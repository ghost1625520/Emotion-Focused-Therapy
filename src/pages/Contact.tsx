import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { dataService } from '../lib/dataService';
import { useToastContext } from '../context/ToastContext';
import { useRealtimeRefresh } from '../hooks/useRealtimeRefresh';

export function Contact() {
  const { addToast } = useToastContext();
  const [content, setContent] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const fetchContent = async () => {
    try {
      const pageContent = await dataService.getContent();
      const contentMap: Record<string, string> = {};
      pageContent.forEach((c: any) => { contentMap[c.key] = c.value; });
      setContent(contentMap);
    } catch (err) {
      console.error('Failed to fetch contact content:', err);
    }
  };

  useEffect(() => { fetchContent(); }, []);
  useRealtimeRefresh('pages_content', fetchContent);

  const t = (key: string, defaultValue: string) => content[key] || defaultValue;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    dataService.saveMessage(formData);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      addToast('success', '訊息已成功送出！我們將儘速與您聯繫。');
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  return (
    <div className="pt-20 pb-24 bg-ivory min-h-screen">
      {/* Header */}
      <section className="relative py-32 mb-20 overflow-hidden bg-deep border-b border-border">
        <div className="absolute inset-0 z-0">
          <img 
            src={t('contact_hero_image', 'https://picsum.photos/seed/contact-hero/1920/600')} 
            alt="Contact Hero" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep/50 to-deep"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-black mb-8 text-white tracking-tight leading-tight">
              {t('contact_title', '聯絡我們')}
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto font-medium leading-relaxed">
              {t('contact_subtitle', '如果您有任何關於課程、會員或合作的疑問，歡迎隨時與我們聯繫。')}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-10">
            <div className="p-10 bg-white rounded-[3rem] border border-border shadow-xl">
              <h3 className="text-2xl font-black text-deep mb-10 tracking-tight">聯絡資訊</h3>
              <div className="space-y-8">
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-primary shadow-inner shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-deep text-xs uppercase tracking-widest mb-2">學會地址</h4>
                    <p className="text-content text-sm leading-relaxed font-medium">{t('contact_address', '台北市大安區某某路 123 號 4 樓')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-primary shadow-inner shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-deep text-xs uppercase tracking-widest mb-2">聯絡電話</h4>
                    <p className="text-content text-sm font-medium">{t('contact_phone', '02-2345-6789')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-primary shadow-inner shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-deep text-xs uppercase tracking-widest mb-2">電子郵件</h4>
                    <p className="text-content text-sm font-medium">{t('contact_email', 'service@tweft.org.tw')}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-10 bg-primary rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-[3rem]"></div>
              <h3 className="text-xl font-black mb-6 text-accent uppercase tracking-widest relative z-10">服務時間</h3>
              <p className="text-white/90 text-sm leading-relaxed mb-8 font-medium relative z-10">
                週一至週五：09:00 - 18:00<br />
                週六、週日及國定假日：休息
              </p>
              <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest relative z-10">
                * 諮商服務請直接聯繫各治療師或機構。
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-12 rounded-[4rem] border border-border shadow-2xl relative">
            <h3 className="text-3xl font-black text-deep mb-10 tracking-tight">發送訊息</h3>
            
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6 shadow-inner">
                    <CheckCircle2 size={40} />
                  </div>
                  <h4 className="text-2xl font-black text-deep mb-4">發送成功</h4>
                  <p className="text-muted font-medium max-w-xs">感謝您的來信。我們已收到您的訊息，將儘速由專人為您處理。</p>
                </motion.div>
              ) : (
                <motion.form key="form" className="space-y-8" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-xs font-black text-muted uppercase tracking-widest">姓名</label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-6 py-4 bg-ivory border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                        placeholder="您的姓名"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black text-muted uppercase tracking-widest">電子郵件</label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-6 py-4 bg-ivory border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-muted uppercase tracking-widest">主旨</label>
                    <input
                      id="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-6 py-4 bg-ivory border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                      placeholder="您想詢問的事項"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-muted uppercase tracking-widest">訊息內容</label>
                    <textarea
                      id="message"
                      rows={6}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-6 py-4 bg-ivory border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all resize-none font-medium text-content"
                      placeholder="請輸入您的問題或建議..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-5 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark hover:shadow-2xl disabled:bg-slate-300 disabled:shadow-none transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm"
                  >
                    {isSubmitting ? '處理中...' : <><Send size={20} /> 發送訊息</>}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Map Section */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24"
        >
          <div className="bg-white p-4 md:p-6 rounded-[3rem] md:rounded-[4rem] border border-border shadow-2xl overflow-hidden group">
             <div className="relative w-full h-[400px] md:h-[500px] rounded-[2rem] md:rounded-[3rem] overflow-hidden">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3614.717646452296!2d121.5101683!3d25.0436329!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3442a90802c6b455%3A0xc317498c4f9cf273!2sHengyang%20Rd%2C%20Zhongzheng%20District%2C%20Taipei%20City!5e0!3m2!1sen!2stw!4v1713500000000!5m2!1sen!2stw" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale contrast-125 opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                ></iframe>
                {/* Floating Map Info Overlay */}
                <div className="absolute top-6 left-6 p-6 bg-deep/90 backdrop-blur-md rounded-3xl text-white shadow-2xl border border-white/10 hidden md:block max-w-xs pointer-events-none transition-transform group-hover:scale-105 duration-500">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <MapPin size={16} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest">協會位置</span>
                  </div>
                  <h4 className="text-lg font-black mb-2 tracking-tight">臺灣 EFT 治療學會</h4>
                  <p className="text-white/60 text-xs leading-relaxed font-medium">
                    {t('contact_address', '台北市中正區衡陽路（範例地址）')}
                  </p>
                </div>
             </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
