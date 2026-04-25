import React from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function DirectoryDisclaimer() {
  return (
    <div className="pt-20 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          to="/find-therapist"
          className="flex items-center gap-2 text-slate-400 hover:text-primary font-black mb-8 transition-colors uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> 返回找心理師
        </Link>

        <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-slate-100">
          <div className="flex items-center gap-6 mb-12">
            <div className="w-20 h-20 bg-accent/10 text-accent rounded-3xl flex items-center justify-center shadow-lg shadow-accent/5">
              <AlertCircle size={36} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-deep mb-2 tracking-tight">名錄免責聲明</h1>
              <p className="text-slate-500 font-medium tracking-wide uppercase text-xs">Directory Disclaimer</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none space-y-8 text-slate-600 font-medium leading-relaxed">
            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第一條：資訊正確性</h2>
              <p>本名錄所列之專業者資訊均由各專業者自行提供，本學會已盡力核對其專業資格，但不保證所有資訊之即時性與完整性。</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第二條：非醫療建議</h2>
              <p>本名錄之目的僅為提供專業者資訊之檢索，不構成任何醫療建議或特定專業者之推薦。</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第三條：服務責任</h2>
              <p>本學會不對任何專業者提供之服務品質、效果或爭議負法律責任。使用者應自行評估並決定是否接受服務。</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第四條：個資保護</h2>
              <p>使用者不得利用本名錄之資訊進行任何商業推廣、騷擾或非法用途。本學會保留追究法律責任之權利。</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第五條：條款變更</h2>
              <p>本學會保留隨時修改本聲明之權利，修改後之條款將公告於官方網站，不另行個別通知。</p>
            </section>
          </div>

          <div className="mt-16 pt-10 border-t border-slate-100 text-sm text-slate-400">
            最後更新日期：2026-04-01
          </div>
        </div>
      </div>
    </div>
  );
}
