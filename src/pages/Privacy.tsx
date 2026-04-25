import React from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, Eye, FileText, CheckCircle2 } from 'lucide-react';

export function Privacy() {
  return (
    <div className="pt-20 pb-24 bg-slate-50 min-h-screen">
      {/* Header */}
      <section className="bg-primary py-24 mb-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <img 
            src="https://picsum.photos/seed/privacy-hero/1920/600" 
            alt="Privacy Hero" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-black mb-8 text-white tracking-tight leading-tight">
              隱私權政策
            </h1>
            <p className="text-xl text-slate-200 max-w-3xl mx-auto font-medium leading-relaxed">
              您的隱私對我們至關重要。本政策說明我們如何收集、使用、披露、轉移及儲存您的資訊。
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-slate-100 space-y-16">
          {/* Section 1 */}
          <section className="space-y-6">
            <div className="flex items-center gap-4 text-primary mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                <Shield size={24} />
              </div>
              <h2 className="text-3xl font-black tracking-tight">個人資料的收集與使用</h2>
            </div>
            <p className="text-slate-600 font-medium leading-relaxed text-lg">
              個人資料是指可用以識別或聯絡特定個人的資料。您與臺灣EFT治療學會或其關係機構聯絡時，可能會被要求提供個人資料。
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: '註冊帳戶', desc: '當您註冊會員、報名課程或參與線上活動時，我們會收集您的姓名、電子郵件、電話等資訊。' },
                { title: '專業認證', desc: '針對認證會員，我們會收集您的執業證照、學經歷等專業背景資料。' },
                { title: '付款資訊', desc: '當您進行交易時，我們會透過安全的第三方支付平台處理您的付款資訊。' },
                { title: '通訊紀錄', desc: '當您與我們聯繫時，我們會保留您的通訊紀錄以協助解決您的問題。' }
              ].map((item, i) => (
                <div key={i} className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                  <h3 className="text-lg font-black text-deep mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2 */}
          <section className="space-y-6">
            <div className="flex items-center gap-4 text-primary mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                <Lock size={24} />
              </div>
              <h2 className="text-3xl font-black tracking-tight">資料安全與保護</h2>
            </div>
            <p className="text-slate-600 font-medium leading-relaxed text-lg">
              我們採取多項安全措施，以確保您的個人資料在傳輸與儲存過程中的安全性。
            </p>
            <ul className="space-y-4">
              {[
                '使用 SSL 加密技術保護資料傳輸。',
                '限制僅有授權人員可存取敏感資料。',
                '定期進行系統安全漏洞掃描與更新。',
                '與符合國際安全標準的第三方服務商合作。'
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-1" />
                  <span className="text-slate-600 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-6">
            <div className="flex items-center gap-4 text-primary mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                <Eye size={24} />
              </div>
              <h2 className="text-3xl font-black tracking-tight">Cookie 與其他技術</h2>
            </div>
            <p className="text-slate-600 font-medium leading-relaxed text-lg">
              我們的網站、線上服務、互動應用程式、電子郵件訊息及廣告可能會使用「Cookie」及其他技術，例如像素標籤或網路信標。
            </p>
            <div className="p-8 bg-accent/10 rounded-[2.5rem] border border-accent/20">
              <p className="text-secondary font-bold leading-relaxed">
                這些技術可協助我們更了解使用者行為，告訴我們使用者曾瀏覽過網站的哪些部分，並提升廣告及網路搜尋的效能。
              </p>
            </div>
          </section>

          {/* Footer of the policy */}
          <div className="pt-16 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-400 font-bold uppercase tracking-widest mb-4">
              最後更新日期：2026年4月4日
            </p>
            <p className="text-slate-500 font-medium">
              若您對本隱私權政策有任何疑問，請透過 <a href="mailto:privacy@tweft.org.tw" className="text-primary hover:underline">privacy@tweft.org.tw</a> 與我們聯繫。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
