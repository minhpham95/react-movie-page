import React, { useState } from 'react';
import { registerUser, loginUser } from '../lib/simpleAuth';

const AuthModal = ({
  isOpen = true,
  onClose,
  onSuccess,
  onAuthSuccess,
  initialMode = 'login'
}) => {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSuccessCallback = (userData) => {
    if (typeof onSuccess === 'function') onSuccess(userData);
    if (typeof onAuthSuccess === 'function') onAuthSuccess(userData);
    if (typeof onClose === 'function') onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      if (mode === 'register') {
        if (!name.trim()) {
          throw new Error('Vui lòng nhập Họ và Tên.');
        }
        
        const newUser = await registerUser({ name: name.trim(), email, password });
        handleSuccessCallback(newUser);
      } else {
        
        const loggedUser = await loginUser({ email, password });
        handleSuccessCallback(loggedUser);
      }
    } catch (err) {
      setError(err.message || 'Đã có lỗi xảy ra, vui lòng thử lại.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#0f0c29] border border-gray-800 rounded-2xl p-6 sm:p-8 shadow-2xl text-white">
        {/* Nút đóng */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          ✕
        </button>

        {/* Tab Đăng Nhập / Đăng Ký */}
        <div className="flex border-b border-gray-800 mb-6">
          <button
            type="button"
            onClick={() => { setMode('login'); setError(null); }}
            className={`flex-1 pb-3 text-sm font-bold transition-all border-b-2 cursor-pointer ${
              mode === 'login'
                ? 'border-red-600 text-white'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            Đăng Nhập
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setError(null); }}
            className={`flex-1 pb-3 text-sm font-bold transition-all border-b-2 cursor-pointer ${
              mode === 'register'
                ? 'border-red-600 text-white'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            Đăng Ký
          </button>
        </div>

        {/* Thông báo lỗi */}
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/40 text-red-400 text-xs text-center font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Họ và Tên
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ví dụ: Minh Pham"
                className="w-full px-3.5 py-2.5 rounded-lg bg-gray-900 border border-gray-800 text-white text-sm focus:outline-none focus:border-red-600 transition-colors"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              Địa chỉ Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg bg-gray-900 border border-gray-800 text-white text-sm focus:outline-none focus:border-red-600 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              Mật khẩu
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-lg bg-gray-900 border border-gray-800 text-white text-sm focus:outline-none focus:border-red-600 transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-lg shadow-red-600/30 transition-all cursor-pointer disabled:opacity-50"
          >
            {isLoading
              ? 'Đang xử lý...'
              : mode === 'register'
              ? 'Tạo Tài Khoản Mới'
              : 'Đăng Nhập Ngay'}
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-gray-400">
          {mode === 'register' ? (
            <>
              Đã có tài khoản?{' '}
              <span
                onClick={() => { setMode('login'); setError(null); }}
                className="text-red-400 hover:underline cursor-pointer font-semibold"
              >
                Đăng nhập tại đây
              </span>
            </>
          ) : (
            <>
              Chưa có tài khoản?{' '}
              <span
                onClick={() => { setMode('register'); setError(null); }}
                className="text-red-400 hover:underline cursor-pointer font-semibold"
              >
                Đăng ký tài khoản mới
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default AuthModal;
