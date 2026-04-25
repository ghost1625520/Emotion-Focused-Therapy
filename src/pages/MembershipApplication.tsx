// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  FileText, 
  User, 
  Mail, 
  Phone, 
  Briefcase, 
  Building2, 
  ShieldCheck, 
  Upload, 
  CheckCircle2,
  AlertCircle,
  ArrowLeft
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { dataService } from '../lib/dataService';

export function MembershipApplication() {
  const { user, profile, loading, hasPermission } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    profession: '',
    institution: '',
    licenseNumber: '',
    reason: '',
    certificate: '',
    referrer: ''
  });

  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate('/login', { state: { from: { pathname: '/apply' } } });
      } else if (!hasPermission('applyMembership')) {
        // If they are logged in but don't have permission (e.g. Editor)
        navigate('/');
      }
    }
    if (user) {
      setFormData(prev => ({ ...prev, name: profile?.displayName || '', email: user.email || '' }));
    }
  }, [user, loading, hasPermission, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, certificate: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // if (!user) return; // Mocking: allow submission for now

    setIsSubmitting(true);
    setError(null);

    try {
      await dataService.saveApplication({
        ...formData,
        userId: user?.id,
        userName: profile?.displayName || user?.email || ''
      });
      setIsSuccess(true);
      setTimeout(() => navigate('/portal'), 3000);
    } catch (err) {
      console.error('Application submission error:', err);
      setError('提交申請失敗，請稍後再試。');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen pt-40 flex justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-40 pb-24 bg-slate-50">
        <div className="max-w-md mx-auto px-4 text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-12 rounded-[3rem] shadow-xl border border-slate-100"
          >
            <div className="w-20 h-20 bg-green-100 rounded-3xl flex items-center justify-center text-green-500 mx-auto mb-8">
              <CheckCircle2 size={40} />
            </div>
            <h1 className="text-3xl font-bold text-primary mb-4">申請已提交</h1>
            <p className="text-slate-500 mb-8">
              感謝您的申請！我們已收到您的入會資料，審核完成後將以電子郵件通知您。
            </p>
            <div className="text-sm text-slate-400 font-bold">
              即將自動跳轉回個人儀表板...
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-24 bg-ivory min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate('/portal')}
          className="flex items-center gap-2 text-muted hover:text-primary font-black mb-8 transition-colors uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> 返回個人儀表板
        </button>

        <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-border relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-[4rem] -z-0"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-6 mb-12">
              <div className="w-20 h-20 bg-primary text-white rounded-3xl flex items-center justify-center shadow-lg shadow-primary/20">
                <FileText size={36} />
              </div>
              <div>
                <h1 className="text-4xl font-black text-deep mb-2 tracking-tight">入會申請表單</h1>
                <p className="text-muted font-medium">請填寫以下資訊以完成臺灣EFT治療學會正式會員申請</p>
              </div>
            </div>

            {error && (
              <div className="mb-10 p-6 bg-red-50 text-red-600 rounded-3xl flex items-center gap-4 font-bold text-sm border border-red-100">
                <AlertCircle size={20} /> {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest flex items-center gap-2">
                    <User size={14} className="text-accent" /> 姓名
                  </label>
                  <input
                    required
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-8 py-5 bg-secondary border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                    placeholder="請輸入真實姓名"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest flex items-center gap-2">
                    <Mail size={14} className="text-accent" /> 電子郵件
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-8 py-5 bg-secondary border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                    placeholder="example@email.com"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest flex items-center gap-2">
                    <Phone size={14} className="text-accent" /> 聯絡電話
                  </label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-8 py-5 bg-secondary border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                    placeholder="0912-345-678"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest flex items-center gap-2">
                    <Briefcase size={14} className="text-accent" /> 專業職稱
                  </label>
                  <select
                    required
                    name="profession"
                    value={formData.profession}
                    onChange={handleChange}
                    className="w-full px-8 py-5 bg-secondary border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium appearance-none text-content"
                  >
                    <option value="">請選擇</option>
                    <option value="諮商心理師">諮商心理師</option>
                    <option value="臨床心理師">臨床心理師</option>
                    <option value="精神科醫師">精神科醫師</option>
                    <option value="社工師">社工師</option>
                    <option value="相關系所學生">相關系所學生</option>
                    <option value="其他">其他</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted uppercase tracking-widest flex items-center gap-2">
                  <Building2 size={14} className="text-accent" /> 執業機構 / 就讀學校
                </label>
                <input
                  required
                  type="text"
                  name="institution"
                  value={formData.institution}
                  onChange={handleChange}
                  className="w-full px-8 py-5 bg-secondary border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                  placeholder="請輸入完整名稱"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest flex items-center gap-2">
                    <ShieldCheck size={14} className="text-accent" /> 專業證照號碼
                  </label>
                  <input
                    type="text"
                    name="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={handleChange}
                    className="w-full px-8 py-5 bg-secondary border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                    placeholder="例如：諮心字第 000000 號"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest flex items-center gap-2">
                    <User size={14} className="text-accent" /> 推薦人 (若有)
                  </label>
                  <input
                    type="text"
                    name="referrer"
                    onChange={handleChange}
                    className="w-full px-8 py-5 bg-secondary border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                    placeholder="請輸入推薦人姓名"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted uppercase tracking-widest flex items-center gap-2">
                  <Upload size={14} className="text-accent" /> 專業證照或學生證影本
                </label>
                <div className="flex items-center gap-6">
                  <label className="flex-grow flex items-center justify-center gap-4 px-8 py-6 bg-secondary border-2 border-dashed border-border rounded-3xl cursor-pointer hover:bg-white hover:border-primary transition-all group shadow-inner">
                    <Upload size={24} className="text-muted group-hover:text-primary transition-colors" />
                    <span className="text-sm text-muted font-black group-hover:text-primary transition-colors">
                      {formData.certificate ? '已選擇檔案 (點擊更換)' : '點擊上傳檔案 (JPG/PNG)'}
                    </span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                  </label>
                  {formData.certificate && (
                    <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-white shadow-xl">
                      <img src={formData.certificate} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted uppercase tracking-widest flex items-center gap-2">
                  入會動機與期待
                </label>
                <textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-8 py-5 bg-secondary border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                  placeholder="請簡述您對學會的期待..."
                />
              </div>

              <div className="pt-10">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-6 bg-primary text-white font-black rounded-3xl hover:bg-primary-dark hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 transition-all disabled:opacity-50 flex items-center justify-center gap-3 text-lg uppercase tracking-widest"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                      處理中...
                    </>
                  ) : (
                    <>
                      確認提交申請 <CheckCircle2 size={22} />
                    </>
                  )}
                </button>
                <p className="text-center text-muted text-[10px] mt-6 font-black uppercase tracking-widest">
                  提交後將由秘書處進行人工審核，約需 3-5 個工作天
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
