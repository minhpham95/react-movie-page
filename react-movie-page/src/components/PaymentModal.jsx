// src/components/PaymentModal.jsx
import React, { useState } from 'react';
import { updateUserSubscription } from '../lib/simpleAuth';

const PaymentModal = ({ isOpen = true, selectedPlan, onClose, onPaymentSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState('stripe'); // 'stripe' | 'vietqr'
  const [isProcessing, setIsProcessing] = useState(false);

  // Stripe test stimulated
  const [cardData, setCardData] = useState({
    number: '4242 4242 4242 4242',
    expiry: '12/28',
    cvc: '123',
    name: 'NGUYEN VAN DEMO'
  });

  if (!isOpen || !selectedPlan) return null;

  const handleCompletePayment = () => {
    setIsProcessing(true);

    setTimeout(() => {
      const updatedUser = updateUserSubscription(selectedPlan.id);
      setIsProcessing(false);
      if (typeof onPaymentSuccess === 'function') {
        onPaymentSuccess(updatedUser);
      }
    }, 900);
  };

  const amountNumber = selectedPlan.id === 'premium' ? 120000 : 70000;
  const qrUrl = `https://img.vietqr.io/image/MB-0988888888-compact2.png?amount=${amountNumber}&addInfo=NETCLONE%20${selectedPlan.id.toUpperCase()}&accountName=NETCLONE%20DEMO`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#0e0c20] border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-white">
        {/* Nút đóng */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
        >
          ✕
        </button>

        {/* Tiêu đề & Thông tin gói */}
        <div className="text-center mb-5">
          <span className="text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full bg-red-600/20 text-red-400 border border-red-500/30">
            Thanh Toán An Toàn (Demo)
          </span>
          <h2 className="text-2xl font-black mt-2">Nâng Cấp {selectedPlan.name}</h2>
          <p className="text-xs text-gray-400 mt-1">
            Tổng thanh toán: <span className="text-base font-bold text-red-500">{selectedPlan.price}</span> ({selectedPlan.resolution})
          </p>
        </div>

        {/* TAB CHỌN PHƯƠNG THỨC THANH TOÁN */}
        <div className="grid grid-cols-2 gap-2 p-1.5 bg-gray-950/80 rounded-2xl border border-gray-800 mb-6">
          <button
            type="button"
            onClick={() => setPaymentMethod('stripe')}
            className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              paymentMethod === 'stripe'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
            }`}
          >
            💳 Thẻ Stripe (Test)
          </button>

          <button
            type="button"
            onClick={() => setPaymentMethod('vietqr')}
            className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              paymentMethod === 'vietqr'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
            }`}
          >
            📱 Quét Mã QR (VietQR)
          </button>
        </div>

        {/* NỘI DUNG PHƯƠNG THỨC 1: STRIPE TEST CARD */}
        {paymentMethod === 'stripe' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-4 rounded-2xl border border-gray-700/80 shadow-inner">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[11px] font-mono tracking-wider text-gray-400">STRIPE TEST CARD</span>
                <span className="text-xs font-bold text-amber-400">VISA / MASTERCARD</span>
              </div>

              {/* Số thẻ */}
              <div className="mb-3">
                <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1">Số Thẻ (Điền Sẵn)</label>
                <input
                  type="text"
                  value={cardData.number}
                  onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                  className="w-full bg-black/40 border border-gray-700 rounded-lg px-3 py-2 text-sm font-mono text-white tracking-widest focus:outline-none focus:border-red-500"
                />
              </div>

              {/* Hạn thẻ & CVC */}
              <div className="grid grid-cols-2 gap-3 mb-2">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1">Hết Hạn</label>
                  <input
                    type="text"
                    value={cardData.expiry}
                    onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                    className="w-full bg-black/40 border border-gray-700 rounded-lg px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1">CVC / CVV</label>
                  <input
                    type="text"
                    value={cardData.cvc}
                    onChange={(e) => setCardData({ ...cardData, cvc: e.target.value })}
                    className="w-full bg-black/40 border border-gray-700 rounded-lg px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>
            </div>

            <p className="text-[11px] text-gray-400 text-center">
              Mã thẻ test được cung cấp sẵn để demo luồng thanh toán quốc tế của Stripe.
            </p>

            <button
              onClick={handleCompletePayment}
              disabled={isProcessing}
              className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-lg shadow-red-600/30 transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Đang Xác Thực Qua Stripe...</span>
                </>
              ) : (
                <span>Thanh Toán Ngay ({selectedPlan.price}) →</span>
              )}
            </button>
          </div>
        )}

        {/* NỘI DUNG PHƯƠNG THỨC 2: QUÉT MÃ VIETQR */}
        {paymentMethod === 'vietqr' && (
          <div className="space-y-4 text-center">
            {/* Khung hiển thị QR code */}
            <div className="bg-white p-3 rounded-2xl w-48 h-48 mx-auto flex items-center justify-center shadow-lg border-2 border-red-500/40">
              <img
                src={qrUrl}
                alt="VietQR Demo Payment"
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>

            {/* Thông tin chuyển khoản */}
            <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-3 text-xs text-left space-y-1">
              <div className="flex justify-between">
                <span className="text-gray-400">Ngân hàng:</span>
                <span className="font-bold text-white">MB Bank (Quân Đội)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Số tài khoản:</span>
                <span className="font-mono font-bold text-white">0988888888</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Nội dung CK:</span>
                <span className="font-mono font-bold text-red-400">NETCLONE {selectedPlan.id.toUpperCase()}</span>
              </div>
            </div>

            {/* CẢNH BÁO AN TOÀN DEMO */}
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-2.5 text-[11px] text-amber-300">
              ⚠️ <strong>Lưu ý:</strong> Không xác thực mã PIN/OTP chuyển tiền thật. Hãy bấm nút bên dưới để hệ thống tự động kích hoạt VIP!
            </div>

            {/* Nút xác nhận mô phỏng 1 click */}
            <button
              onClick={handleCompletePayment}
              disabled={isProcessing}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Đang Kiểm Tra Giao Dịch...</span>
                </>
              ) : (
                <span>✓ Tôi Đã Chuyển Khoản Xong (Kích Hoạt VIP)</span>
              )}
            </button>
          </div>
        )}

        <div className="mt-4 pt-3 border-t border-gray-800/80 flex items-center justify-center gap-2 text-[10px] text-gray-500">
          <span>🔒 Mã hóa 256-bit SSL</span>
          <span>•</span>
          <span>100% Mock Demo Safe</span>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
