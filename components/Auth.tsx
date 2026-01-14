
import React, { useState } from 'react';

interface AuthProps {
  onLogin: (success: boolean) => void;
  onCancel: () => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin, onCancel }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth logic
    if (email === 'admin@luan.me' && password === 'admin123') {
      onLogin(true);
    } else {
      setError('Email hoặc mật khẩu không chính xác. Gợi ý: admin@luan.me / admin123');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-md bg-slate-900 border border-white/10 rounded-3xl p-8 shadow-2xl animate-fade-in">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl shadow-lg shadow-indigo-500/20">
            🔒
          </div>
          <h2 className="text-2xl font-bold text-white">Quản trị viên</h2>
          <p className="text-gray-400 text-sm">Vui lòng đăng nhập để quản lý trang của bạn</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-slate-800 border border-white/10 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 outline-none text-white transition-all"
              placeholder="admin@luan.me"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Mật khẩu</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-slate-800 border border-white/10 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 outline-none text-white transition-all"
              placeholder="••••••••"
            />
          </div>
          
          {error && <p className="text-red-400 text-xs bg-red-400/10 p-2 rounded-lg text-center">{error}</p>}

          <div className="flex flex-col gap-3">
            <button 
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
            >
              Đăng nhập ngay
            </button>
            <button 
              type="button"
              onClick={onCancel}
              className="w-full bg-transparent hover:bg-white/5 text-gray-400 py-2 rounded-xl text-sm transition-all"
            >
              Quay lại xem Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Auth;
