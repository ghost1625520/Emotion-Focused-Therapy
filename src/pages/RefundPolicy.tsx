import React from 'react';
import { motion } from 'motion/react';
import { CreditCard, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function RefundPolicy() {
  return (
    <div className="pt-20 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          to="/courses"
          className="flex items-center gap-2 text-slate-400 hover:text-primary font-black mb-8 transition-colors uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> 返回課程列表
        </Link>

        <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-slate-100">
          <div className="flex items-center gap-6 mb-12">
            <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-3xl flex items-center justify-center shadow-lg shadow-secondary/5">
              <CreditCard size={36} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-deep mb-2 tracking-tight">課程退費條款</h1>
              <p className="text-slate-500 font-medium tracking-wide uppercase text-xs">Course Refund Policy</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none space-y-8 text-slate-600 font-medium leading-relaxed">
            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第一條：退費原則</h2>
              <p>本學會課程退費依據各縣市短期補習班設立及管理自治條例辦理，並考量學會行政作業成本。</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第二條：退費級距</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>開課日前 30 日提出退費申請者，退還實繳費用之 90%。</li>
                <li>開課日前 7 日至 29 日提出退費申請者，退還實繳費用之 70%。</li>
                <li>開課日前 1 日至 6 日提出退費申請者，退還實繳費用之 50%。</li>
                <li>開課當日及開課後提出退費申請者，不予退費。</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第三條：行政手續費</h2>
              <p>所有退費申請均需扣除 5% 行政手續費（最低 100 元，最高 500 元）。</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第四條：不可抗力因素</h2>
              <p>如因天災、疫情等不可抗力因素導致課程取消，本學會將全額退費或提供課程延期方案。</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第五條：申請方式</h2>
              <p>請填寫退費申請表並檢附繳費證明，寄送至學會秘書處電子信箱辦理。</p>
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
