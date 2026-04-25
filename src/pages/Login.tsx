import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { LogIn, Heart, ShieldCheck, UserCheck } from 'lucide-react';
import { supabase } from '../lib/supabase';

export function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const from = (location.state as any)?.from?.pathname || '/portal';

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}${from}`
        }
      });
      if (error) throw error;
      // Note: Redirect happens automatically
    } catch (err: any) {
      setError(err.message || '登入失敗，請稍後再試。');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 flex flex-col justify-center bg-ivory">
      <div className="max-w-md w-full mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-12 rounded-[4rem] shadow-2xl border border-border text-center"
        >
          <div className="w-24 h-24 bg-secondary rounded-[2.5rem] flex items-center justify-center text-primary mx-auto mb-10 shadow-lg shadow-primary/10">
            <Heart size={48} fill="currentColor" />
          </div>
          
          <h1 className="text-3xl font-black text-deep mb-2 tracking-tight">會員登入</h1>
          <p className="text-muted font-medium mb-12">歡迎加入臺灣EFT治療學會專業社群</p>

          {error && (
            <div className="mb-8 p-5 bg-red-50 text-red-600 rounded-3xl text-xs font-black uppercase tracking-widest border border-red-100">
              {error}
            </div>
          )}

          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-4 px-8 py-5 bg-white border-2 border-border text-deep font-black rounded-3xl hover:bg-secondary transition-all shadow-sm hover:shadow-xl disabled:opacity-50 uppercase tracking-widest text-sm"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-6 h-6" />
            {loading ? '登入中...' : '使用 Google 帳號登入'}
          </button>

          <div className="mt-16 grid grid-cols-3 gap-6">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-muted shadow-inner">
                <ShieldCheck size={24} />
              </div>
              <span className="text-[9px] font-black text-muted uppercase tracking-widest">安全加密</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-muted shadow-inner">
                <UserCheck size={24} />
              </div>
              <span className="text-[9px] font-black text-muted uppercase tracking-widest">身分驗證</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-muted shadow-inner">
                <LogIn size={24} />
              </div>
              <span className="text-[9px] font-black text-muted uppercase tracking-widest">快速存取</span>
            </div>
          </div>
        </motion.div>
        
        <p className="mt-10 text-center text-xs text-muted font-medium">
          登入即代表您同意我們的 <a href="/privacy" className="underline hover:text-primary font-black">隱私權政策</a>
        </p>
      </div>
    </div>
  );
}
