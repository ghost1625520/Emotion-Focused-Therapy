import React from 'react';
import { motion } from 'motion/react';
import { Copyright as CopyrightIcon, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Copyright() {
  return (
    <div className="pt-20 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          to="/"
          className="flex items-center gap-2 text-slate-400 hover:text-primary font-black mb-8 transition-colors uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> 返回首頁
        </Link>

        <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-slate-100">
          <div className="flex items-center gap-6 mb-12">
            <div className="w-20 h-20 bg-deep/10 text-deep rounded-3xl flex items-center justify-center shadow-lg shadow-deep/5">
              <CopyrightIcon size={36} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-deep mb-2 tracking-tight">版權宣告</h1>
              <p className="text-slate-500 font-medium tracking-wide uppercase text-xs">Copyright Notice</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none space-y-8 text-slate-600 font-medium leading-relaxed">
            <p className="text-lg font-bold text-deep">© 2026 台灣情緒取向治療學會 (Taiwan EFT Association). All Rights Reserved.</p>
            
            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第一條：著作權歸屬</h2>
              <p>本網站所刊載之所有內容，包括但不限於文字、圖片、影音、圖表、程式碼、版面設計等，均受中華民國著作權法及國際著作權條約之保護。</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第二條：授權使用</h2>
              <p>使用者僅限於個人、非商業目的之瀏覽與下載。未經本學會書面授權，嚴禁以任何形式進行重製、改作、散布、公開傳輸或商業用途。</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第三條：引用規範</h2>
              <p>引用本網站內容時，應註明出處並保持內容之完整性，不得有誤導或損害本學會聲譽之行為。</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第四條：外部連結</h2>
              <p>本網站所提供之外部連結，其著作權歸原作者或原網站所有，本學會不負任何擔保責任。</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第五條：侵權處理</h2>
              <p>如發現任何侵犯本學會著作權之行為，本學會將依法追究法律責任，並請求損害賠償。</p>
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
