// src/components/SubscriptionModal.jsx
import React from 'react';

const PLANS = [
  {
    id: 'basic',
    name: 'Gói Tiêu Chuẩn (Basic)',
    price: '70,000 đ',
    period: '/ tháng',
    resolution: 'Full HD 1080p',
    desc: 'Xem phim chuẩn Full HD trên 1 thiết bị.',
    color: 'border-blue-500/50 hover:border-blue-500 bg-blue-950/20',
    btnColor: 'bg-blue-600 hover:bg-blue-700'
  },
  {
    id: 'premium',
    name: 'Gói Cao Cấp (Premium VIP)',
    price: '120,000 đ',
    period: '/ tháng',
    resolution: '4K Ultra HD + HDR',
    desc: 'Chất lượng 4K đỉnh cao trên mọi thiết bị.',
    color: 'border-red-500/50 hover:border-red-500 bg-red-950/20',
    btnColor: 'bg-red-600 hover:bg-red-700'
  }
];

const SubscriptionModal = ({ isOpen = true, onClose, onSelectPlan }) => {
  if (!isOpen) return null;

  const handleChoosePlan = (plan) => {
    if (typeof onSelectPlan === 'function') {
      onSelectPlan(plan);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#0f0c29] border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-white">
        {/* Nút đóng */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
        >
          ✕
        </button>

        {/* Tiêu đề */}
        <div className="text-center mb-6">
          <span className="text-[11px] uppercase tracking-wider font-bold px-3 py-1 rounded-full bg-red-600/20 text-red-400 border border-red-500/30">
            Nâng Cấp Tài Khoản
          </span>
          <h2 className="text-2xl font-black mt-2">Chọn Gói Xem Phim</h2>
          <p className="text-gray-400 text-xs mt-1">Bấm chọn một gói để tiến hành thanh toán demo</p>
        </div>

        <div className="space-y-4">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              onClick={() => handleChoosePlan(plan)}
              className={`p-4 rounded-2xl border-2 cursor-pointer transition-all hover:scale-[1.02] flex items-center justify-between gap-4 ${plan.color}`}
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-gray-800 text-gray-300">
                  {plan.resolution}
                </span>
                <h3 className="font-bold text-base text-white mt-1">{plan.name}</h3>
                <p className="text-xs text-gray-400 mt-0.5">{plan.desc}</p>
              </div>

              <div className="text-right flex-shrink-0">
                <div className="text-lg font-black text-white">{plan.price}</div>
                <div className="text-[10px] text-gray-400 mb-2">{plan.period}</div>
                <button
                  type="button"
                  className={`px-4 py-1.5 rounded-lg text-white font-bold text-xs shadow-md cursor-pointer ${plan.btnColor}`}
                >
                  Chọn Gói →
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-[11px] text-gray-500 mt-5">
          Hệ thống mô phỏng thanh toán an toàn 100% cho mục đích Demo.
        </p>
      </div>
    </div>
  );
};

export default SubscriptionModal;