import { motion } from 'motion/react';
import { 
  BookOpen, 
  LayoutGrid, 
  Users, 
  FileCheck, 
  TrendingUp, 
  Check, 
  ChevronRight, 
  ExternalLink, 
  Award, 
  Medal, 
  ShieldCheck 
} from 'lucide-react';
import { cn } from '../lib/utils';

const steps = [
  {
    id: '01',
    title: '基礎訓練 (Externship)',
    hours: '28-30 小時',
    description: '核心理論與階段模式的全面概覽。包含現場演示、影片分析及小組練習。',
    icon: <BookOpen className="w-6 h-6 text-primary" />
  },
  {
    id: '02',
    title: '核心技術 (Core Skills)',
    hours: '48 小時 (分四次)',
    description: '深入演練 EFT 的具體介入技術。分段訓練第一階段與第二階段的臨床實務。',
    icon: <LayoutGrid className="w-6 h-6 text-primary" />
  },
  {
    id: '03',
    title: '個人與團體督導',
    hours: '至少 8 小時個人督導',
    description: '由具備 EFT 專業訓練與督導經驗的督導進行個別指導。需提交錄影帶進行臨床討論。',
    icon: <Users className="w-6 h-6 text-primary" />
  },
  {
    id: '04',
    title: '最終認證審核',
    hours: '專業委員會審核',
    description: '提交兩段錄影帶與相關個案摘要。展現您對 EFT 模型的高掌握度。',
    icon: <FileCheck className="w-6 h-6 text-primary" />
  }
];

const advantages = [
  { title: '專業名錄推薦', desc: '您的姓名可列入協會專業名錄，增加民眾與合作單位的辨識度。' },
  { title: '專業社群支持', desc: '加入內部專業群組，與資深督導與同儕進行臨床案例討論與資源共享。' },
  { title: '課程優惠待遇', desc: '享有協會主辦大型國際工作坊與特定進階課程的專屬早鳥或會員折扣。' },
  { title: '個案轉介優先', desc: '協會在接到外部媒體或企業合作需求時，將優先推薦具認證資格之會員。' }
];

export function CertificationPath() {
  return (
    <div className="pt-20">
      {/* 1. Academic Header */}
      <section className="relative py-24 md:py-32 bg-deep overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black tracking-[0.2em] text-white/80 uppercase mb-8"
            >
              Certification Path
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter"
            >
              認證路徑
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/60 font-medium leading-relaxed"
            >
              成為國際認可的情緒焦點治療師。我們提供嚴謹、系統化且充滿支持的認證體系，協助您達成職業生涯的新高峰。
            </motion.p>
          </div>
        </div>
      </section>

      {/* 2. Philosophy Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full border border-slate-100 italic">
            <ShieldCheck size={16} className="text-primary" />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">EFT Professional Path</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-deep leading-tight">
            不僅是一張證照，<br />更是一份對卓越的承諾
          </h2>
          <p className="text-slate-500 font-medium leading-relaxed max-w-3xl mx-auto">
            Emotion-Focused Therapy 重視情緒經驗、關係互動與臨床實證。完成認證代表您的專業能力已達到協會訓練標準，並能在複雜的個人、伴侶或家庭工作中，穩定地提供高品質服務。
          </p>
        </div>
      </section>

      {/* 3. Steps Grid */}
      <section className="py-16 md:py-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connection Line (Desktop) */}
            <div className="hidden lg:block absolute top-[15%] left-[10%] right-[10%] h-[1px] bg-slate-200 -z-0" />
            
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 z-10"
              >
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary/10 transition-colors shadow-inner">
                  {step.icon}
                </div>
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest block mb-1">Step {step.id}</span>
                    <h3 className="text-xl font-black text-deep leading-tight group-hover:text-primary transition-colors">{step.title}</h3>
                  </div>
                  <div className="flex items-center gap-2 text-primary">
                    <TrendingUp size={12} className="stroke-[3]" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{step.hours}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Advantages & CTA */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          <div className="flex-1 space-y-12 w-full">
            <div>
              <h2 className="text-4xl font-black text-deep mb-6 tracking-tight">獲得認證後的優勢</h2>
              <p className="text-slate-500 font-medium">認證不僅是終點，更是進入專業精英圈的起點。</p>
            </div>
            <div className="grid grid-cols-1 gap-8">
              {advantages.map((adv, i) => (
                <div key={i} className="flex gap-5 group items-start">
                  <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:border-primary transition-all shadow-sm">
                    <Check size={18} className="text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-deep mb-1 leading-tight">{adv.title}</h4>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">{adv.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-[460px]">
            <div className="bg-deep p-10 md:p-14 rounded-[3.5rem] text-white relative overflow-hidden shadow-2xl shadow-deep/20">
              {/* Badge Watermark */}
              <Award className="absolute -right-8 -bottom-8 w-56 h-56 text-white/5 rotate-12" />
              
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-10 border border-white/10 backdrop-blur-sm">
                <Medal size={32} className="text-primary" />
              </div>
              
              <h3 className="text-3xl font-black mb-6 leading-tight">
                準備好開始您的專業成長之旅了嗎？
              </h3>
              
              <p className="text-white/50 text-sm mb-10 leading-relaxed font-medium">
                我們會一步步協助您，從基礎訓練到最終審核，確保您在過程中感受到支持與專業導引。
              </p>
              
              <button className="w-full py-5 bg-white text-deep text-xs font-black rounded-2xl hover:bg-primary-dark hover:text-white transition-all flex items-center justify-center gap-3 uppercase tracking-widest shadow-xl shadow-black/10">
                下載認證指南 PDF
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Official HQ Info */}
      <section className="py-20 bg-slate-50 border-y border-slate-200/50">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-10">
          <div className="flex flex-col items-center gap-4">
             <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">EFT TRAINING</span>
             <h2 className="text-3xl md:text-4xl font-black text-deep tracking-tight">瞭解更多關於 EFT 專業訓練細節</h2>
          </div>
          <p className="text-base text-slate-500 font-medium max-w-2xl mx-auto">
            您可以參考協會公告與訓練手冊，瞭解最新課程、督導、審核標準與專業名錄申請方式。
          </p>
          <div className="pt-4">
            <a 
              href="/contact" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-5 bg-deep lg:hover:bg-primary-dark text-white transition-all rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg shadow-deep/10"
            >
              聯絡認證窗口
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
