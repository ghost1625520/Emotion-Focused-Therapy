import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, UserPlus, FileText, Send, ArrowRight, LogIn, Award, ShieldCheck, BookOpen } from 'lucide-react';
import { dataService } from '../lib/dataService';
import { Link } from 'react-router-dom';

export function Membership() {
  const [content, setContent] = useState<Record<string, string>>({});

  useEffect(() => {
    let mounted = true;
    dataService.getContent().then(pageContent => {
      if (!mounted) return;
      const contentMap: Record<string, string> = {};
      pageContent.forEach((c: any) => {
        contentMap[c.key] = c.value;
      });
      setContent(contentMap);
    }).catch(console.error);
    return () => { mounted = false; };
  }, []);

  const t = (key: string, defaultValue: string) => content[key] || defaultValue;

  return (
    <div className="pt-20 pb-24 bg-ivory min-h-screen">
      {/* Header - Academic Branding */}
      <section className="relative py-32 mb-20 overflow-hidden bg-secondary border-b border-border">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src={t('membership_hero_image', 'https://picsum.photos/seed/membership-hero/1920/600')} 
            alt="Membership Hero" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-secondary"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-black mb-8 text-deep tracking-tight leading-tight">
              {t('membership_title', '加入臺灣EFT治療學會')}
            </h1>
            <p className="text-xl text-content max-w-3xl mx-auto font-medium leading-relaxed">
              {t('membership_subtitle', '與專業同行，在依附科學的引領下，共同推動台灣 EFT 的發展。')}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Benefits Section */}
          <div className="space-y-12">
            <h2 className="text-4xl font-black text-deep flex items-center gap-4 tracking-tight">
              <Award className="text-accent" size={40} />
              會員權益與專業成長
            </h2>
            <div className="grid grid-cols-1 gap-10">
              {[
                { title: '課程優惠', desc: '報名本學會舉辦之所有認證課程與工作坊，享會員專屬折扣。', icon: BookOpen },
                { title: '專業名錄推廣', desc: '認證會員可於「尋找治療師」專區獲得個人專屬頁面介紹。', icon: ShieldCheck },
                { title: '專業資源', desc: '優先獲取國際 EFT 最新研究資訊、中文翻譯文獻及實務工具。', icon: FileText },
                { title: '社群交流', desc: '加入專屬專業討論群組，與同儕進行臨床經驗交流與支持。', icon: UserPlus },
              ].map((benefit, i) => (
                <div key={i} className="flex gap-6 p-8 bg-white rounded-[2.5rem] shadow-xl border border-border hover:shadow-2xl transition-all group">
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                    <benefit.icon size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-deep mb-2">{benefit.title}</h3>
                    <p className="text-content font-medium leading-relaxed text-sm">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-10 bg-deep text-white rounded-[3rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-[3rem]"></div>
              <h3 className="text-2xl font-black mb-8 relative z-10">入會流程</h3>
              <ol className="space-y-6 relative z-10">
                {[
                  '填寫線上申請表單並送出。',
                  '繳納入會費與年度常年會費（審核通過後通知）。',
                  '正式開通會員權限，享有專屬資源。'
                ].map((step, i) => (
                  <li key={i} className="flex gap-5 items-start">
                    <span className="w-8 h-8 rounded-xl bg-accent text-deep flex items-center justify-center shrink-0 font-black">
                      {i + 1}
                    </span>
                    <span className="font-medium text-lg">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Call to Action Section */}
          <div className="lg:pt-20">
            <div className="p-12 bg-white border border-border rounded-[4rem] shadow-2xl text-center sticky top-32">
              <div className="w-24 h-24 bg-accent/10 text-accent rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-inner">
                <UserPlus size={48} />
              </div>
              <h3 className="text-3xl font-black text-deep mb-6 tracking-tight">準備好加入了嗎？</h3>
              <p className="text-lg text-content mb-12 font-medium leading-relaxed">
                加入臺灣EFT治療學會，與我們一起在專業領域深耕。
              </p>
              <div className="space-y-6">
                <Link 
                  to="/apply"
                  className="w-full flex items-center justify-center gap-4 py-6 bg-primary text-white font-black rounded-2xl hover:shadow-2xl hover:shadow-primary/20 transition-all text-lg uppercase tracking-widest"
                >
                  立即填寫線上申請 <ArrowRight size={24} />
                </Link>
                <div className="pt-10 border-t border-border">
                  <p className="text-[10px] font-black text-muted mb-6 uppercase tracking-widest">已經是會員？</p>
                  <Link 
                    to="/login"
                    className="w-full flex items-center justify-center gap-4 py-5 bg-secondary text-deep font-black rounded-2xl hover:bg-border transition-all border border-border"
                  >
                    <LogIn size={20} /> 會員登入
                  </Link>
                </div>
                <div className="pt-8 flex flex-col gap-4 text-[10px] font-black text-muted uppercase tracking-widest">
                  <Link to="/policies/member-terms" className="hover:text-primary transition-colors underline underline-offset-4">電子會員條款</Link>
                  <Link to="/policies/refund" className="hover:text-primary transition-colors underline underline-offset-4">課程退費條款</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

