import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Users, Mail, Phone, MessageSquare, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { dataService } from '../lib/dataService';

export function Waitlist() {
  const { user, profile, loading, hasPermission } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const courseName = location.state?.courseName || '精選課程';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    note: '',
    agree: false
  });

  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate('/login', { state: { from: location } });
      } else if (!hasPermission('submitWaitlist')) {
        navigate('/');
      }
    }
    if (user) {
      setFormData(prev => ({ ...prev, name: profile?.displayName || user.email || '', email: user.email || '' }));
    }
  }, [user, loading, hasPermission, navigate, location]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      await dataService.saveMessage({
        type: 'waitlist',
        course: courseName,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        note: formData.note,
        userId: user?.id,
      });
      setIsSuccess(true);
    } catch (err) {
      console.error('Waitlist submission error:', err);
      setError('提交失敗，請稍後再試。');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !user) return (
    <div className="min-h-screen pt-40 flex justify-center">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (isSuccess) {
    return (
      <div className="pt-20 pb-24 bg-slate-50 min-h-screen flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-12 rounded-[3rem] shadow-2xl text-center border border-slate-100"
        >
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-green-50">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-black text-deep mb-4 tracking-tight">提交成功！</h2>
          <p className="text-slate-500 font-medium mb-10 leading-relaxed">
            我們已收到您的候補申請。若有名額釋出，我們將第一時間依序通知您。
          </p>
          <button 
            onClick={() => navigate('/courses')}
            className="w-full py-5 bg-primary text-white font-black rounded-2xl hover:shadow-xl transition-all"
          >
            返回課程列表
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-400 hover:text-primary font-black mb-8 transition-colors uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> 返回上一頁
        </button>

        <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-slate-100">
          <div className="flex items-center gap-6 mb-12">
            <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-3xl flex items-center justify-center shadow-lg shadow-secondary/5">
              <Users size={36} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-deep mb-2 tracking-tight">課程候補申請</h1>
              <p className="text-slate-500 font-medium tracking-wide uppercase text-xs">Waitlist Registration: {courseName}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  姓名
                </label>
                <input
                  required
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium"
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  電子郵件
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium"
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  聯絡電話
                </label>
                <input
                  required
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                備註說明
              </label>
              <textarea
                name="note"
                value={formData.note}
                onChange={handleChange}
                rows={4}
                placeholder="若有特殊需求請在此說明..."
                className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium"
              />
            </div>

            <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
              <input
                required
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
                className="mt-1 w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary"
              />
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                我同意學會收集上述個人資訊，僅用於本次課程候補通知及相關行政作業。
              </p>
            </div>

            {error && (
              <div className="p-6 bg-red-50 text-red-600 rounded-3xl font-bold text-sm border border-red-100">
                {error}
              </div>
            )}

            <div className="pt-10">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-6 bg-secondary text-white font-black rounded-3xl hover:shadow-2xl hover:shadow-secondary/30 hover:-translate-y-1 transition-all disabled:opacity-50 flex items-center justify-center gap-3 text-lg"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                    提交中...
                  </>
                ) : (
                  <>
                    確認提交候補 <Send size={22} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
