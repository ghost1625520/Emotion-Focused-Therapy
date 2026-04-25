import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User } from 'lucide-react';
import { dataService } from '../../lib/dataService';

export function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await dataService.loginAdmin(username, password);
      // onAuthStateChange in useAuth will pick up the session and fetch the real profile
      navigate('/admin/dashboard');
    } catch (err: any) {
      setError(err.message || '登入失敗，請檢查帳號密碼');
    }
  };

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-[3rem] shadow-2xl p-12 border border-border">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-secondary rounded-3xl flex items-center justify-center text-primary mx-auto mb-6 shadow-lg shadow-primary/10">
            <Lock size={36} />
          </div>
          <h1 className="text-2xl font-black text-deep tracking-tight">學會後台管理系統</h1>
          <p className="text-muted font-medium text-sm mt-2">請輸入管理員帳號密碼</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">管理員信箱 (Email)</label>
            <div className="relative">
              <User className="absolute left-6 top-1/2 -translate-y-1/2 text-muted" size={18} />
              <input
                type="email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-14 pr-8 py-5 bg-secondary border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                placeholder="admin@tweft.org.tw"
                required
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">登入密碼</label>
            <div className="relative">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-muted" size={18} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-14 pr-8 py-5 bg-secondary border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                placeholder="請輸入您的密碼"
                required
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-xs font-black text-center uppercase tracking-widest">{error}</p>}

          <button
            type="submit"
            className="w-full py-5 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 uppercase tracking-widest text-sm"
          >
            登入管理後台
          </button>
        </form>
      </div>
    </div>
  );
}
