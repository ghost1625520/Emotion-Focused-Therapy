import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Facebook, Instagram, Mail, Phone, MapPin, Youtube, Check } from 'lucide-react';
import { dataService } from '../lib/dataService';
import { cn } from '../lib/utils';

const footerLinks = [
  {
    title: '關於我們',
    links: [
      { name: '學會簡介', href: '/about' },
      { name: '學會大紀事', href: '/milestones' },
      { name: 'EFT 介紹', href: '/eft-intro' },
      { name: '師資團隊', href: '/trainers' },
      { name: '常見問題', href: '/faq' },
    ],
  },
  {
    title: '專業培訓',
    links: [
      { name: '認證課程', href: '/courses' },
      { name: '國際認證路徑', href: '/certification' },
      { name: '最新消息', href: '/news' },
      { name: '課程預約', href: '/contact' },
    ],
  },
  {
    title: '會員專區',
    links: [
      { name: '會員權益', href: '/membership' },
      { name: '會員名錄', href: '/member-directory' },
      { name: '隱私權政策', href: '/privacy' },
      { name: '電子會員條款', href: '/policies/member-terms' },
      { name: '課程退費條款', href: '/policies/refund' },
      { name: '名錄免責聲明', href: '/policies/directory-disclaimer' },
      { name: '版權宣告', href: '/policies/copyright' },
      { name: '聯絡我們', href: '/contact' },
    ],
  },
];

export function Footer() {
  const [content, setContent] = useState<Record<string, string>>({});
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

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

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      try {
        await dataService.saveSubscriber({ email, status: 'active', joinedAt: new Date().toISOString() });
        setSubscribed(true);
        setEmail('');
        setTimeout(() => setSubscribed(false), 3000);
      } catch (err) {
        console.error('Failed to subscribe:', err);
      }
    }
  };

  return (
    <footer className="bg-deep text-slate-300 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-20">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-8 group">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                <img src="/twEFT_logo.png" alt="Logo" className="h-8 w-auto object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tight text-white uppercase leading-none">{t('site_name', '臺灣EFT治療學會')}</span>
                <span className="text-[10px] text-muted font-black tracking-widest uppercase mt-1">{t('site_tagline', 'Taiwan Emotion-Focused Therapy Association')}</span>
              </div>
            </Link>
            <p className="text-muted mb-10 max-w-sm leading-relaxed text-sm font-medium">
              {t('footer_about', '致力於推廣情緒焦點治療 (EFT)，協助個人、伴侶及家庭建立更深層、更安全的依附連結。')}
            </p>
            
            {/* Newsletter Subscription */}
            <div className="mb-10 p-6 bg-white/5 rounded-3xl border border-white/10">
              <h3 className="text-xs font-black text-accent uppercase tracking-widest mb-4">訂閱學會電子報</h3>
              <p className="text-[10px] text-slate-500 mb-4 font-medium uppercase tracking-widest">獲取國際 EFT 最新研究與工作坊快訊</p>
              <form className="flex gap-2" onSubmit={handleSubscribe}>
                <input 
                  type="email" 
                  placeholder="您的電子郵件" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-grow px-4 py-3 bg-deep border border-white/10 rounded-xl text-xs focus:ring-2 focus:ring-primary outline-none transition-all"
                />
                <button 
                  type="submit"
                  disabled={subscribed}
                  className={cn(
                    "px-4 py-3 text-[10px] font-black rounded-xl transition-all uppercase tracking-widest flex items-center gap-2",
                    subscribed ? "bg-green-500 text-white" : "bg-primary text-deep hover:bg-white"
                  )}
                >
                  {subscribed ? <><Check size={12} /> 已訂閱</> : '訂閱'}
                </button>
              </form>
            </div>

            <div className="flex gap-5">
              <a href={t('facebook_url', '#')} className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all border border-white/10 shadow-sm">
                <Facebook size={20} />
              </a>
              <a href={t('instagram_url', '#')} className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all border border-white/10 shadow-sm">
                <Instagram size={20} />
              </a>
              <a href={t('youtube_url', '#')} className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all border border-white/10 shadow-sm">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-accent font-black mb-8 uppercase tracking-[0.2em] text-[10px]">{group.title}</h3>
              <ul className="space-y-5">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-slate-400 hover:text-accent transition-colors text-xs font-black uppercase tracking-widest"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-8">
          <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest">
            © {new Date().getFullYear()} {t('site_name', '臺灣EFT治療學會')}. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center lg:justify-end gap-x-10 gap-y-4 text-slate-500 text-[10px] font-black uppercase tracking-widest">
            <div className="flex items-center gap-2.5">
              <MapPin size={14} className="text-accent" />
              <span>{t('contact_address', '台北市大安區某某路 123 號 4 樓')}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone size={14} className="text-accent" />
              <span>{t('contact_phone', '02-2345-6789')}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail size={14} className="text-accent" />
              <span>{t('contact_email', 'service@tweft.org.tw')}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
