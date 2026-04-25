import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Heart, Mail, Phone, MessageSquare, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function InterestRegistration() {
  const { user, loading, hasPermission } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const courseCategory = location.state?.category || 'EFT 相關課程';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interests: [] as string[],
    note: '',
    agree: false
  });

  const categories = [
    'EFCT 伴侶治療',
    'EFIT 個人治療',
    'EFFT 家庭治療',
    '督導培訓',
    '認證路徑說明會'
  ];

  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate('/login', { state: { from: location } });
      } else if (!hasPermission('submitWaitlist')) {
        navigate('/');
      }
    }
    if (user) {
      setFormData(prev => ({ ...prev, name: user.displayName || '', email: user.email || '' }));
    }
  }, [user, loading, hasPermission, navigate, location]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const handleCategoryChange = (cat: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(cat)
        ? prev.interests.filter(i => i !== cat)
        : [...prev.interests, cat]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Mock submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSuccess(true);
    setIsSubmitting(false);
  };

  if (loading || !user) return null;

  if (isSuccess) {
    return (
      <div className="pt-20 pb-24 bg-slate-50 min-h-screen flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-12 rounded-[3rem] shadow-2xl text-center border border-slate-100"
        >
          <div className="w-24 h-24 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-accent/5">
            <Heart size={48} fill="currentColor" />
          </div>
          <h2 className="text-3xl font-black text-deep mb-4 tracking-tight">感謝您的關注！</h2>
          <p className="text-slate-500 font-medium mb-10 leading-relaxed">
            我們已收到您的意願登記。當有相關新課程資訊時，我們將優先通知您。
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
            <div className="w-20 h-20 bg-accent/10 text-accent rounded-3xl flex items-center justify-center shadow-lg shadow-accent/5">
              <Heart size={36} fill="currentColor" />
            </div>
            <div>
              <h1 className="text-4xl font-black text-deep mb-2 tracking-tight">開課意願登記</h1>
              <p className="text-slate-500 font-medium tracking-wide uppercase text-xs">Interest Registration for Future Courses</p>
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
            </div>

            <div className="space-y-6">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                感興趣的課程類別
              </label>
              <div className="flex flex-wrap gap-4">
                {categories.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all border ${
                      formData.interests.includes(cat)
                        ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                        : 'bg-white text-slate-500 border-slate-100 hover:border-primary/30'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                其他建議或想說的話
              </label>
              <textarea
                name="note"
                value={formData.note}
                onChange={handleChange}
                rows={4}
                placeholder="例如：希望開課的地點、時間段..."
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
                我同意學會收集上述個人資訊，僅用於新課程資訊通知及相關行政作業。
              </p>
            </div>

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
                    確認提交意願 <Send size={22} />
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
