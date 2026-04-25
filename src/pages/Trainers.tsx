import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  GraduationCap, 
  ShieldCheck, 
  Mail, 
  Globe, 
  ExternalLink,
  ChevronRight,
  Quote,
  LayoutGrid,
  Library,
  Briefcase
} from 'lucide-react';
import { dataService, Member } from '../lib/dataService';
import { cn } from '../lib/utils';

export function Trainers() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const allMembers = await dataService.getMembers();
        setMembers(allMembers.filter(m =>
          ['trainer', 'supervisor'].includes(m.category ?? '')
        ));
      } catch (err) {
        console.error('Failed to fetch trainers:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchTrainers();
  }, []);

  // Stats for the preamble section
  const stats = [
    { value: '03', label: '國際認證培訓員' },
    { value: '15+', label: '認證督導' },
    { value: '10K+', label: '培訓時數' },
    { value: '1M+', label: '服務學員' }
  ];

  return (
    <div className="pt-20 pb-24 bg-white min-h-screen">
      {/* 1. Hero Section */}
      <section className="bg-deep py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2670&auto=format&fit=crop" 
            alt="Faculty Hero" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black text-white/80 uppercase tracking-widest mb-6 border border-white/10"
            >
              Our Faculty
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl font-black mb-8 text-white tracking-tight leading-[1.1]"
            >
              師資陣容
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl text-white/70 font-medium leading-relaxed"
            >
              匯集海內外最頂尖的 EFT 專家。我們的導師不僅具備深厚的學術功底，更擁有數萬小時的臨床實務經驗。
            </motion.p>
          </div>
        </div>
      </section>

      {/* 2. Preamble & Stats Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="space-y-10 md:space-y-12">
            <div>
               <h2 className="text-3xl md:text-4xl font-black text-deep mb-6 leading-tight">
                傳承自國際標準，<br />紮根於在地實務
              </h2>
              <p className="text-slate-500 font-medium leading-relaxed max-w-xl">
                協會師資皆具備 EFT 取向的完整訓練、督導與臨床實務經驗。他們不僅是知識的傳授者，更是您在專業成長路上的同行者與守護者。
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-8 md:gap-12">
              {stats.map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className="text-3xl md:text-4xl font-black text-primary tracking-tighter">{stat.value}</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative group mt-8 lg:mt-0">
            <div className="absolute -inset-4 bg-deep/5 rounded-[2.5rem] md:rounded-[3rem] -z-10 group-hover:bg-deep/10 transition-colors"></div>
            <div className="bg-deep p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl">
               {/* Shield Watermark */}
               <ShieldCheck className="absolute -right-4 -bottom-4 w-32 md:w-48 h-32 md:h-48 text-white/5" />
               
               <h3 className="text-xl md:text-2xl font-black mb-6 md:mb-8 flex items-center gap-3">
                 <span>師資認證標準</span>
               </h3>
               <p className="text-white/60 text-xs md:text-sm mb-6 md:mb-8 leading-relaxed font-medium">
                 所有導師需具備心理學或相關領域博士或碩士學位，並完成 EFT 取向的進階訓練、督導與教學審核。協會持續檢核教學內容，確保訓練品質與國際研究同步。
               </p>
               <ul className="space-y-3 md:space-y-4">
                  {[
                    '嚴謹的臨床錄影審核',
                    '數千小時的督導經驗',
                    '對依附理論的深厚研究',
                    '優異的教學評鑑紀錄'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-xs md:text-sm font-bold text-white/90">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
               </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Faculty List */}
      <section className="py-12 md:py-24 bg-slate-50/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-24 md:space-y-32">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">正在載入專家名單...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-20">
              <p className="text-slate-400 font-black uppercase tracking-widest text-sm">師資資料暫時無法載入，請稍後再試</p>
            </div>
          ) : members.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <p className="text-slate-400 font-black uppercase tracking-widest text-sm">目前尚無師資資料</p>
            </div>
          ) : members.map((member, index) => (
            <motion.div 
              key={member.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={cn(
                "flex flex-col gap-10 md:gap-16 lg:gap-20",
                index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row",
                "items-center lg:items-start" // Align items to center on mobile, top on desktop
              )}
            >
              {/* Image Container - Fixed consistent sizing across RWD */}
              <div className="w-48 sm:w-56 md:w-64 lg:w-[32%] flex-shrink-0 relative group">
                <div className={cn(
                  "absolute inset-0 bg-primary/10 -z-10 transition-transform duration-500 group-hover:scale-105",
                  index % 2 === 1 ? "rounded-[4rem 1rem 4rem 4rem]" : "rounded-[1rem 4rem 4rem 4rem]"
                )}></div>
                <div className={cn(
                  "aspect-[4/5] overflow-hidden shadow-xl border-4 border-white relative",
                  index % 2 === 1 
                    ? "rounded-tr-[4rem] rounded-bl-[4rem] rounded-br-[1rem] rounded-tl-[1rem]" 
                    : "rounded-tl-[1rem] rounded-tr-[4rem] rounded-bl-[1rem] rounded-br-[4rem]"
                )}>
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover grayscale brightness-95 contrast-105 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating Tags - Smaller & Elegant */}
                  <div className={cn(
                    "absolute top-4 flex flex-col gap-1.5",
                    index % 2 === 1 ? "left-4 items-start" : "right-4 items-end"
                  )}>
                    {member.tags?.map((tag, i) => (
                      <span key={i} className="px-2.5 py-0.5 bg-white/95 backdrop-blur-sm shadow-sm text-[7px] font-black tracking-widest text-deep rounded-full border border-slate-100 uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Content Box - Centered on Mobile, Staggered on Desktop */}
              <div className={cn(
                "flex-1 space-y-8 text-center", // Mobile default: centered
                index % 2 === 1 ? "lg:text-right" : "lg:text-left" // Desktop: staggered
              )}>
                <div className="space-y-3">
                   <h2 className="text-3xl md:text-5xl font-black text-deep tracking-tight">
                    {member.name}
                  </h2>
                  <div className={cn(
                    "text-base md:text-lg font-bold text-slate-400 font-sans flex items-center gap-3 justify-center",
                    index % 2 === 1 ? "lg:justify-end" : "lg:justify-start"
                  )}>
                    <div className={cn("w-6 h-[1px] bg-slate-200 hidden lg:block", index % 2 === 1 && "order-last")} />
                    {member.title}
                    <div className={cn("w-6 h-[1px] bg-slate-200 hidden lg:block", index % 2 === 0 && "order-last")} />
                  </div>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-y border-slate-200/60 py-8">
                  <div className="space-y-2">
                    <div className={cn(
                      "flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest justify-center",
                      index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
                    )}>
                      <Library size={14} className="text-primary" />
                      <span>教育背景</span>
                    </div>
                    <p className="text-sm font-bold text-slate-600 leading-snug">{member.education}</p>
                  </div>
                  <div className="space-y-2">
                    <div className={cn(
                      "flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest justify-center",
                      index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
                    )}>
                      <LayoutGrid size={14} className="text-primary" />
                      <span>專業專長</span>
                    </div>
                    <p className="text-sm font-bold text-slate-600 leading-snug">{member.specialty}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className={cn(
                    "flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest justify-center",
                    index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
                  )}>
                    <Briefcase size={14} className="text-primary" />
                    <span>臨床經歷與成就</span>
                  </div>
                  <div className={cn(
                    "relative p-6 md:p-8 bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden",
                    index % 2 === 1 && "lg:text-right"
                  )}>
                    <Quote className={cn(
                      "absolute -top-3 w-10 h-10 text-slate-200/20",
                      index % 2 === 1 ? "-right-3" : "-left-3"
                    )} />
                    <p className="text-sm font-medium text-slate-500 leading-relaxed italic relative z-10 px-2 lg:px-0">
                      {member.experience}
                    </p>
                    <div className="mt-4 text-[11px] font-black text-deep uppercase tracking-tighter">
                      {member.experienceQuote}
                    </div>
                  </div>
                </div>

                <div className={cn(
                  "flex flex-wrap items-center gap-4 justify-center",
                  index % 2 === 1 ? "lg:justify-end" : "lg:justify-start"
                )}>
                  <button className="px-8 py-4 bg-deep text-white text-[11px] font-black rounded-2xl hover:bg-primary transition-all flex items-center gap-2 uppercase tracking-widest shadow-xl shadow-deep/5">
                    查看完整介紹
                    <ChevronRight size={16} />
                  </button>
                  <div className="flex items-center gap-3">
                    {member.social?.website && (
                      <a href={member.social.website} className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-all shadow-sm">
                        <ExternalLink size={16} />
                      </a>
                    )}
                    {member.social?.globe && (
                      <a href={member.social.globe} className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-all shadow-sm">
                        <Globe size={16} />
                      </a>
                    )}
                    {member.social?.email && (
                      <a href={`mailto:${member.social.email}`} className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-all shadow-sm">
                        <Mail size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Bottom CTA Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50 rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-bl-full -z-0"></div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-black text-deep mb-8 tracking-tight">
              想邀請我們的導師進行演講或合作？
            </h2>
            <p className="text-slate-500 font-medium mb-12 leading-relaxed">
              我們非常樂意將 EFT 的專業知識帶入您的機構。歡迎透過下方按鈕聯繫協議相關事宜。
            </p>
            <button className="px-12 py-5 bg-primary/10 text-primary hover:bg-primary hover:text-white text-sm font-black rounded-[2rem] transition-all border border-primary/20">
              提交合作意向書
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
