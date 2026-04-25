import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, ShieldCheck, ArrowLeft, Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { dataService } from '../lib/dataService';

export function ProfileSettings() {
  const { user, profile, hasPermission, loading, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    phone: '',
    bio: ''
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
        displayName: profile?.displayName || user.displayName || '',
        email: user.email || '',
        phone: (profile as any)?.phone || '',
        bio: (profile as any)?.bio || '',
      }));
    }
  }, [user, loading, hasPermission, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    try {
      await dataService.updateProfile(user!.id, {
        displayName: formData.displayName,
        phone: formData.phone,
        bio: formData.bio,
      });
      await refreshProfile();
      setMessage('個人資料已成功更新！');
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setError('儲存失敗，請稍後再試。');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading || !user) return (
    <div className="min-h-screen pt-40 flex justify-center">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="pt-20 pb-24 bg-ivory min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate('/portal')}
          className="flex items-center gap-2 text-muted hover:text-primary font-black mb-8 transition-colors uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> 返回個人儀表板
        </button>

        <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-border">
          <div className="flex items-center gap-6 mb-12">
            <div className="w-20 h-20 bg-primary text-white rounded-3xl flex items-center justify-center shadow-lg shadow-primary/20">
              <User size={36} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-deep mb-2 tracking-tight">個人資料設定</h1>
              <p className="text-muted font-medium">管理您的帳戶資訊與偏好設定</p>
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
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-10 p-6 bg-red-50 text-red-600 rounded-3xl flex items-center gap-4 font-bold text-sm border border-red-100"
            >
              <AlertCircle size={20} /> {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-xs font-black text-muted uppercase tracking-widest flex items-center gap-2">
                  <User size={14} className="text-accent" /> 顯示名稱
                </label>
                <input
                  required
                  type="text"
                  name="displayName"
                  value={formData.displayName}
                  onChange={handleChange}
                  className="w-full px-8 py-5 bg-secondary border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-muted uppercase tracking-widest flex items-center gap-2">
                  <Mail size={14} className="text-accent" /> 電子郵件
                </label>
                <input
                  disabled
                  type="email"
                  name="email"
                  value={formData.email}
                  className="w-full px-8 py-5 bg-border/30 border border-border rounded-2xl outline-none font-medium text-muted cursor-not-allowed"
                />
                <p className="text-[10px] text-muted font-black uppercase tracking-widest pl-2">電子郵件由 Google 帳號提供，無法修改</p>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-muted uppercase tracking-widest flex items-center gap-2">
                  <Phone size={14} className="text-accent" /> 聯絡電話
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-8 py-5 bg-secondary border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-muted uppercase tracking-widest flex items-center gap-2">
                  <ShieldCheck size={14} className="text-accent" /> 會員身分
                </label>
                <div className="w-full px-8 py-5 bg-secondary border border-border rounded-2xl font-black text-primary uppercase tracking-widest text-sm">
                  {profile?.role === 'admin' ? '系統管理員' : 
                   profile?.role === 'staff' ? '秘書處' : 
                   profile?.role === 'instructor' ? '認證培訓師' : 
                   profile?.role === 'professional' ? '認證心理師' : '正式會員'}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-black text-muted uppercase tracking-widest flex items-center gap-2">
                個人簡介
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows={4}
                className="w-full px-8 py-5 bg-secondary border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
              />
            </div>

            <div className="pt-10">
              <button
                type="submit"
                disabled={isSaving}
                className="w-full py-6 bg-primary text-white font-black rounded-3xl hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 transition-all disabled:opacity-50 flex items-center justify-center gap-3 text-lg uppercase tracking-widest"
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
