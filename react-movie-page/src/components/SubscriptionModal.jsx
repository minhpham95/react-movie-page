// src/components/SubscriptionModal.jsx
// import React, { useState } from 'react';

// const PLANS = [
//   {
//     id: 'basic',
//     name: 'Gói Tiêu Chuẩn (Basic)',
//     price: '70,000 đ',
//     period: '/ tháng',
//     badge: 'Phổ Biến',
//     resolution: 'Full HD 1080p',
//     features: [
//       'Xem toàn bộ phim bom tấn không giới hạn',
//       'Độ phân giải Full HD sắc nét',
//       'Xem trên 1 thiết bị cùng lúc',
//       'Không chứa quảng cáo làm phiền'
//     ],
//     borderHover: 'hover:border-blue-500',
//     btnBg: 'bg-blue-600 hover:bg-blue-700'
//   },
//   {
//     id: 'premium',
//     name: 'Gói Cao Cấp (Premium VIP)',
//     price: '120,000 đ',
//     period: '/ tháng',
//     badge: 'Khuyên Dùng',
//     resolution: '4K Ultra HD + HDR',
//     features: [
//       'Toàn bộ đặc quyền của gói Basic',
//       'Chất lượng hình ảnh 4K HDR & âm thanh vòm',
//       'Xem đồng thời trên 4 thiết bị',
//       'Ưu tiên phát luồng phim mới nhất'
//     ],
//     borderHover: 'hover:border-purple-500',
//     btnBg: 'bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700'
//   }
// ];

// const SubscriptionModal = ({
//   isOpen = true,
//   onClose,
//   onSelectPlan,        // Khớp với App.jsx của bạn
//   onSelectPlanToPay    // Hỗ trợ dự phòng
// }) => {
//   const [selectedPlanId, setSelectedPlanId] = useState('premium');

//   if (!isOpen) return null;

//   // Hàm xử lý chọn gói an toàn tuyệt đối
//   const handleContinue = (plan) => {
//     const chosenPlan = plan || PLANS.find((p) => p.id === selectedPlanId);

//     // Kích hoạt hàm từ App.jsx (hỗ trợ cả 2 tên prop)
//     if (typeof onSelectPlan === 'function') {
//       onSelectPlan(chosenPlan);
//     } else if (typeof onSelectPlanToPay === 'function') {
//       onSelectPlanToPay(chosenPlan);
//     }

//     if (typeof onClose === 'function') {
//       onClose();
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
//       <div className="relative w-full max-w-2xl bg-[#0f0c29] border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-white max-h-[90vh] overflow-y-auto">
//         {/* Nút đóng */}
//         <button
//           onClick={onClose}
//           className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
//         >
//           ✕
//         </button>

//         {/* Header Modal */}
//         <div className="text-center mb-8">
//           <span className="text-xs uppercase tracking-widest font-bold px-3 py-1 rounded-full bg-red-600/20 text-red-400 border border-red-500/30">
//             Mở Khóa Toàn Bộ Phim
//           </span>
//           <h2 className="text-2xl sm:text-3xl font-black mt-3">
//             Chọn Gói Thành Viên <span className="text-red-600">NETCLONE</span>
//           </h2>
//           <p className="text-gray-400 text-xs sm:text-sm mt-1 max-w-md mx-auto">
//             Xem phim chuẩn Full HD & 4K không giới hạn, hủy bất kỳ lúc nào.
//           </p>
//         </div>

//         {/* Danh sách 2 gói */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//           {PLANS.map((plan) => {
//             const isSelected = selectedPlanId === plan.id;
//             return (
//               <div
//                 key={plan.id}
//                 onClick={() => setSelectedPlanId(plan.id)}
//                 className={`relative flex flex-col justify-between p-5 rounded-2xl border-2 transition-all cursor-pointer ${
//                   isSelected
//                     ? 'border-red-600 bg-red-950/20 shadow-lg shadow-red-600/20 scale-[1.02]'
//                     : `border-gray-800 bg-gray-900/60 ${plan.borderHover}`
//                 }`}
//               >
//                 <div>
//                   <div className="flex items-center justify-between mb-2">
//                     <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-gray-800 text-gray-300">
//                       {plan.badge}
//                     </span>
//                     <span className="text-xs font-semibold text-gray-400">
//                       {plan.resolution}
//                     </span>
//                   </div>

//                   <h3 className="text-base font-bold text-white mb-2">{plan.name}</h3>
//                   <div className="flex items-baseline gap-1 mb-4">
//                     <span className="text-2xl font-black text-red-500">{plan.price}</span>
//                     <span className="text-xs text-gray-400">{plan.period}</span>
//                   </div>

//                   <ul className="space-y-2 mb-4 text-xs text-gray-300">
//                     {plan.features.map((feat, idx) => (
//                       <li key={idx} className="flex items-center gap-2">
//                         <span className="text-green-400">✓</span>
//                         <span>{feat}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     handleContinue(plan);
//                   }}
//                   className={`w-full py-2.5 rounded-xl text-white font-bold text-xs shadow-md transition-all cursor-pointer ${plan.btnBg}`}
//                 >
//                   Chọn Gói Này
//                 </button>
//               </div>
//             );
//           })}
//         </div>

//         {/* Nút hành động chính */}
//         <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-gray-800">
//           <p className="text-xs text-gray-500 text-center sm:text-left">
//             Thanh toán an toàn (Mô phỏng Stripe/VietQR cho mục đích Demo).
//           </p>
//           <button
//             onClick={() => handleContinue()}
//             className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-lg shadow-red-600/30 transition-all cursor-pointer"
//           >
//             Tiếp Tục Thanh Toán →
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SubscriptionModal;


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

  // Bấm vào là chuyển thẳng sang thanh toán ngay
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

        {/* Danh sách gói: Bấm vào bất kỳ đâu trên thẻ đều chuyển sang thanh toán */}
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