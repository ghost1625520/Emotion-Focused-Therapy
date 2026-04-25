import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ArrowLeft, Save, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function DirectorySettings() {
  const { user, profile, hasPermission, loading } = useAuth();
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    isPublic: true,
    displayName: '',
    city: '台北市',
    specialties: ['伴侶治療', '個人成長'],
    serviceModes: ['實體諮商', '線上諮商'],
    publicEmail: '',
    publicPhone: '',
    isAcceptingClients: true
  });

  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate('/login');
      } else if (!hasPermission('editProfile')) {
        navigate('/portal');
      }
    }
    if (user) {
      setFormData(prev => ({ 
        ...prev, 
        displayName: user.displayName || '', 
        publicEmail: user.email || '' 
      }));
    }
  }, [user, loading, hasPermission, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Mock save
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setMessage('名錄設定已成功更新！');
    setIsSaving(false);
    setTimeout(() => setMessage(null), 3000);
  };

  if (loading || !user) return null;

  const isProfessional = profile?.role === 'professional' || profile?.role === 'instructor' || profile?.role === 'admin';

  return (
    <div className="pt-20 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate('/portal')}
          className="flex items-center gap-2 text-slate-400 hover:text-primary font-black mb-8 transition-colors uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> 返回個人儀表板
        </button>

        <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-slate-100">
          <div className="flex items-center gap-6 mb-12">
            <div className="w-20 h-20 bg-accent/10 text-accent rounded-3xl flex items-center justify-center shadow-lg shadow-accent/5">
              <ShieldCheck size={36} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-deep mb-2 tracking-tight">名錄公開設定</h1>
              <p className="text-slate-500 font-medium">管理您在專業名錄中的顯示資訊與隱私</p>
            </div>
          </div>

          {message && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-10 p-6 bg-green-50 text-green-600 rounded-3xl flex items-center gap-4 font-bold text-sm border border-green-100"
            >
              <CheckCircle2 size={20} /> {message}
            </motion.div>
          )}

          {!isProfessional && (
            <div className="mb-12 p-8 bg-primary/5 rounded-[2rem] border border-primary/10 flex items-start gap-6">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/5">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="text-lg font-black text-deep mb-2 tracking-tight">專業名錄功能說明</h3>
                <p className="text-slate-500 font-medium leading-relaxed">
                  目前您的身分為「一般會員」，僅會出現在「對內會員名錄」中。若您已取得專業認證，請先完成認證申請，通過後即可出現在「對外專業名錄」供民眾查找。
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-12">
            <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100">
              <div className="flex items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${
                    formData.isPublic ? 'bg-green-100 text-green-600 shadow-green-50' : 'bg-slate-200 text-slate-500 shadow-slate-100'
                  }`}>
                    {formData.isPublic ? <Eye size={28} /> : <EyeOff size={28} />}
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-deep mb-1 tracking-tight">公開顯示狀態</h3>
                    <p className="text-slate-500 font-medium text-sm">決定是否在名錄中顯示您的資訊</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    name="isPublic"
                    checked={formData.isPublic}
                    onChange={handleChange}
                    className="sr-only peer" 
                  />
                  <div className="w-16 h-8 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-7 after:transition-all peer-checked:bg-primary shadow-inner"></div>
                </label>
              </div>
            </div>

            <div className={`space-y-10 transition-all ${formData.isPublic ? 'opacity-100' : 'opacity-50 pointer-events-none grayscale'}`}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    顯示姓名
                  </label>
                  <input
                    type="text"
                    name="displayName"
                    value={formData.displayName}
                    onChange={handleChange}
                    className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    服務縣市
                  </label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium"
                  >
                    <option value="台北市">台北市</option>
                    <option value="新北市">新北市</option>
                    <option value="台中市">台中市</option>
                    <option value="高雄市">高雄市</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    公開電子郵件
                  </label>
                  <input
                    type="email"
                    name="publicEmail"
                    value={formData.publicEmail}
                    onChange={handleChange}
                    className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    公開聯絡電話
                  </label>
                  <input
                    type="tel"
                    name="publicPhone"
                    value={formData.publicPhone}
                    onChange={handleChange}
                    className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium"
                  />
                </div>
              </div>

              <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 flex items-center justify-between gap-8">
                <div>
                  <h3 className="text-lg font-black text-deep mb-1 tracking-tight">目前是否接案？</h3>
                  <p className="text-slate-500 font-medium text-sm">若您目前不方便接案，可先關閉此開關</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    name="isAcceptingClients"
                    checked={formData.isAcceptingClients}
                    onChange={handleChange}
                    className="sr-only peer" 
                  />
                  <div className="w-16 h-8 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-7 after:transition-all peer-checked:bg-secondary shadow-inner"></div>
                </label>
              </div>
            </div>

            <div className="pt-10">
              <button
                type="submit"
                disabled={isSaving}
                className="w-full py-6 bg-primary text-white font-black rounded-3xl hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 transition-all disabled:opacity-50 flex items-center justify-center gap-3 text-lg"
              >
                {isSaving ? (
                  <>
                    <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                    儲存中...
                  </>
                ) : (
                  <>
                    儲存變更 <Save size={22} />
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
