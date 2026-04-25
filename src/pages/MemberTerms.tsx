import React from 'react';
import { motion } from 'motion/react';
import { Shield, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function MemberTerms() {
  return (
    <div className="pt-20 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          to="/membership"
          className="flex items-center gap-2 text-slate-400 hover:text-primary font-black mb-8 transition-colors uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> 返回加入會員
        </Link>

        <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-slate-100">
          <div className="flex items-center gap-6 mb-12">
            <div className="w-20 h-20 bg-primary/10 text-primary rounded-3xl flex items-center justify-center shadow-lg shadow-primary/5">
              <Shield size={36} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-deep mb-2 tracking-tight">電子會員條款</h1>
              <p className="text-slate-500 font-medium tracking-wide uppercase text-xs">Member Terms & Conditions</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none space-y-8 text-slate-600 font-medium leading-relaxed">
            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第一條：會員資格</h2>
              <p>申請人須具備相關心理諮商、輔導或醫療專業背景，並經本學會審核通過後方可成為正式會員。</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第二條：會員權利</h2>
              <p>會員享有參加學會舉辦之研討會、工作坊及認證課程之優惠權利，並可存取會員專屬資源庫。</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第三條：會員義務</h2>
              <p>會員應遵守本學會章程，按期繳納常年會費，並維護專業倫理與學會聲譽。</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第四條：會費繳納</h2>
              <p>入會費與常年會費一經繳納，除有特殊事由經理事會核准外，概不退還。</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-deep mb-4">第五條：條款修改</h2>
              <p>本學會保留隨時修改本條款之權利，修改後之條款將公告於官方網站，不另行個別通知。</p>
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
