import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Heart, 
  Zap, 
  X, 
  Check, 
  ChevronRight, 
  Play, 
  Quote, 
  FileText, 
  Users, 
  Search,
  MessageCircle,
  Shield,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function EftIntro() {
  return (
    <div className="bg-ivory min-h-screen">
      {/* 1. Hero Section */}
      <section className="bg-deep pt-40 pb-32 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 bg-primary/20 border border-primary/30 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-primary-light mb-8">
              What is EFT
            </span>
            <h1 className="text-6xl md:text-8xl font-serif font-black mb-10 leading-[1.05] tracking-tight">
              什麼是 EFT
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-medium leading-relaxed max-w-2xl">
              情緒焦點治療 (EFT) 是一套以科學為基礎、以「依附理論」為核心的系統設計。它不只是處理衝突，更是協助我們在情緒的「濔漫之海」中學會自在遨遊，而不被強大的情感洪流所淹沒。
            </p>
          </motion.div>
        </div>
        {/* Decorative mask/pattern */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent skew-x-12 translate-x-1/4"></div>
      </section>

      {/* 2. Three Pillars */}
      <section className="py-24 bg-white relative z-20 -mt-12 mx-4 sm:mx-8 lg:mx-auto max-w-7xl rounded-[3rem] shadow-2xl border border-border/50">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-8 md:px-16">
          {[
            { icon: ShieldCheck, title: '科學實證', desc: '研究顯示 EFT 能顯著降低焦慮與憂鬱，並大幅度提升關係滿意度。超過 30 年的隨機對照試驗支持。' },
            { icon: Heart, title: '核心連結', desc: '從「依附理論」出發，處理人類最核心對於安全感與連結的需求。情緒是引導，而非敵人。' },
            { icon: Zap, title: '快速見效', desc: '相較於傳統療法，EFT 在 8-20 次會談中就能達成深層的情感改善，70-75% 伴侶獲得康復。' }
          ].map((pillar, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center text-primary mx-auto mb-8 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner">
                <pillar.icon size={32} />
              </div>
              <h3 className="text-2xl font-black text-deep mb-4 tracking-tight">{pillar.title}</h3>
              <p className="text-content font-medium leading-relaxed text-sm opacity-80">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Highlight Callout */}
      <section className="py-32 px-4">
        <div className="max-w-5xl mx-auto bg-deep rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden shadow-3xl">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-bl-[4rem] -z-0"></div>
          <div className="relative z-10 text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-black mb-10 leading-tight tracking-tight">
              從「看見循環」到「建立安全感」
            </h2>
            <p className="text-lg md:text-xl text-white/80 font-medium mb-12 leading-relaxed max-w-3xl">
              在 EFT 的視角裡，爭執、冷戰或迴避不只是個性能不能合的問題，而是一場「追趕與撤退」的原始舞曲。當我們看見這這套套習以為常的負面循環，就能停止指責，開始溫暖地接住彼此的情緒。
            </p>
            <p className="text-sm text-white/50 mb-12 italic">
              這樣的改變不是因為雙方努力「變好」，而是因為在安全的治療關係中，我們第一次真正地被「看見」了。
            </p>
            <Link to="/find-therapist" className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 group">
              預約專業心理諮商 <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Comparison Section */}
      <section className="py-32 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-serif font-black text-deep mb-6 tracking-tight">EFT 真正做的是什麼？</h2>
            <p className="text-muted font-bold tracking-widest uppercase text-xs">很多人對「情緒治療」有些誤解，我們想在這裡揭曉。</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Mistakes */}
            <div className="space-y-4">
              <div className="px-8 py-4 bg-secondary/30 rounded-2xl flex items-center gap-3 mb-6">
                <X className="text-red-400" size={18} />
                <span className="text-xs font-black text-muted uppercase tracking-widest">EFT 不是...</span>
              </div>
              {[
                '責怪你「太情緒化」',
                '要你壓抑或管理情緒',
                '分析你為什麼有這些問題',
                '給你一套「衝突解決手冊」'
              ].map((item, i) => (
                <div key={i} className="p-8 bg-white/50 border border-border rounded-2xl flex items-center gap-6 group hover:bg-white transition-all">
                  <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-300">
                    <X size={16} />
                  </div>
                  <span className="text-lg font-bold text-muted/60">{item}</span>
                </div>
              ))}
            </div>

            {/* Truths */}
            <div className="space-y-4">
              <div className="px-8 py-4 bg-accent/10 rounded-2xl flex items-center gap-3 mb-6">
                <Check className="text-accent" size={18} />
                <span className="text-xs font-black text-accent uppercase tracking-widest">EFT 真正做的是...</span>
              </div>
              {[
                '陪你靠近那份被衝擊的感受',
                '讓你在情緒的深海裡學會游泳',
                '看見你在關係中的位置與渴望',
                '協助你觸及並改變的情感核心'
              ].map((item, i) => (
                <div key={i} className="p-8 bg-white border-2 border-accent/20 rounded-2xl flex items-center gap-6 shadow-sm hover:shadow-xl transition-all">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <Check size={16} />
                  </div>
                  <span className="text-lg font-black text-deep">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Three Stages */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-serif font-black text-deep mb-6 tracking-tight">治療的三大階段</h2>
            <p className="text-muted font-bold tracking-widest uppercase text-xs">EFT 透過循序漸進的過程，協助雙方從混沌的衝突走向清晰、透明的連結。</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { 
                num: '01', 
                title: '穩定情緒 (De-escalation)', 
                desc: '識別關係中負面的循環與慣性。治療師會協助雙方停下互相攻擊或逃避的慣性，建立初步的安全感。' 
              },
              { 
                num: '02', 
                title: '重塑連結 (Restructuring)', 
                desc: '深入探索底層的情緒與需求。協助雙方表達脆弱面，並在安全的互動中重新建立情感上的依附與共鳴。' 
              },
              { 
                num: '03', 
                title: '鞏固成果 (Consolidation)', 
                desc: '建立新的正向互動模式，並將其應用到日常生活中。鞏固雙方的安全依附關係，提升未來面對衝突的韌性。' 
              }
            ].map((stage, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative p-12 bg-secondary/30 rounded-[3rem] border border-border group overflow-hidden"
              >
                <div className="absolute -top-6 -right-6 text-9xl font-black text-deep/5 select-none transition-transform group-hover:scale-110 group-hover:text-deep/10 duration-700">
                  {stage.num}
                </div>
                <h3 className="text-2xl font-black text-deep mb-6 leading-tight relative z-10">{stage.title}</h3>
                <div className="w-12 h-1 bg-accent mb-8 rounded-full"></div>
                <p className="text-content font-medium leading-relaxed font-medium relative z-10 opacity-80">{stage.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Seven Dance Steps (Dark Section) */}
      <section className="py-32 bg-deep text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-accent mb-6">
              <Zap size={12} /> 核心技術
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-black mb-8 tracking-tight">EFT 的七個改變舞步</h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto font-medium">這不是一套操作程序，而是一段真實的情感旅程。每個步驟都在邀請你更靠近自己的內心，同時也靠近彼此。</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { id: 'R', label: 'REFLECT', title: '反映情緒', desc: '識別關係中負面的循環。治療師會協助雙方停下互相攻擊或逃避的慣性。', icon: MessageCircle },
              { id: 'I', label: 'INQUIRE', title: '深度追問', desc: '邀請個案進一步探索內心的細微與脆弱情緒，超越表面的憤怒或冷漠。', icon: Search },
              { id: 'S', label: 'SOFTEN', title: '柔化防衛', desc: '在安全的環境下，逐步減少個案的防衛機制，觸及更深層的情感核心。', icon: Shield },
              { id: 'S', label: 'SHARE', title: '分享脆弱', desc: '協助個案以真實的脆弱感，而非憤怒或指責，表達內心的深層需求。', icon: Users }
            ].map((step, i) => (
              <div key={i} className="p-10 bg-white/5 border border-white/10 rounded-[2.5rem] hover:bg-white/10 transition-all group">
                <div className="w-12 h-12 bg-accent/20 text-accent rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <step.icon size={24} />
                </div>
                <div className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-2">
                  {step.id} — {step.label}
                </div>
                <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed font-medium line-clamp-3">
                  {step.desc}
                </p>
              </div>
            ))}
            {/* Added a custom wide item as per design mockup's irregular grid feel */}
            <div className="lg:col-span-4 p-8 bg-gradient-to-r from-accent/20 to-transparent border border-accent/20 rounded-[2.5rem] mt-4 flex items-center justify-between group">
               <p className="text-sm text-white/80 font-medium italic">「當伴侶雙方能夠接住彼此的脆弱，原本刺人的舞步就會變成溫柔的扶持。」</p>
               <Link to="/courses" className="shrink-0 flex items-center gap-2 text-accent font-black uppercase tracking-widest text-[10px] hover:underline transition-all">
                  了解師資培訓課程 <ArrowRight size={14} />
               </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Quote & Science Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-3xl bg-secondary">
                <img 
                  src="https://images.unsplash.com/photo-1544717297-fa95b35c76d0?q=80&w=2670&auto=format&fit=crop" 
                  alt="Dr. Sue Johnson" 
                  className="w-full h-full object-cover grayscale-[30%] mix-blend-multiply opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 p-8 bg-deep text-white rounded-[3rem] shadow-2xl">
                 <div className="text-accent mb-4"><Quote size={32} /></div>
                 <p className="text-sm font-medium leading-relaxed italic opacity-80 mb-6">情緒是人類最原始的溝通語言，也是關係中最被低估的資源。</p>
                 <div className="text-xs font-black uppercase tracking-widest text-white/60">Dr. Sue Johnson<br/>EFT 創始人</div>
              </div>
            </motion.div>

            <div>
              <span className="text-[10px] font-black text-muted uppercase tracking-[0.3em] mb-6 block">Our Core Philosophy</span>
              <h2 className="text-4xl md:text-5xl font-serif font-black text-deep mb-8 leading-tight tracking-tight">
                情緒不只是反應，更是改變的<span className="text-primary italic">關鍵能量</span>
              </h2>
              <p className="text-lg text-content font-medium mb-12 leading-relaxed opacity-80">
                EFT 創始人 Sue Johnson 博士曾說：「情緒告訴我們什麼是對我們重要的，並引導我們向他人尋求聯繫。」在治療過程中，我們不只是壓抑情緒，而是學習連結情緒，透過情緒的轉化來改變關係。
              </p>
              
              <div className="space-y-6">
                {[
                  '依附理論為基石 (Attachment Theory)',
                  '專注於當下的互動循環 (Present Process)',
                  '非病理化的視角 (Non-pathologizing)',
                  '結構化的變革過程 (Structured Stages)'
                ].map((point, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                      <Check size={14} />
                    </div>
                    <span className="text-deep font-bold">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Stats Section (Why Choose EFT) */}
      <section className="py-32 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-black text-deep mb-4 tracking-tight">為何選擇 EFT？</h2>
          <p className="text-muted font-medium mb-20">它是目前國際上少數能通過嚴謹實證研究，並獲得高度認可的評估治療模式。</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { value: '70-75%', label: '成功率', desc: '伴侶能從嚴重的關係困擾中康復' },
              { value: '90%', label: '改善率', desc: '關係滿意度在治療後獲得顯著改善' },
              { value: '極高', label: '持久性', desc: '追蹤研究顯示效能在治療結束後依然穩定' }
            ].map((stat, i) => (
              <div key={i} className="bg-white p-12 rounded-[3.5rem] border border-border flex flex-col items-center group hover:shadow-2xl transition-all">
                <div className="text-5xl font-black text-primary mb-6 group-hover:scale-110 transition-transform duration-500">{stat.value}</div>
                <div className="text-lg font-black text-deep mb-4">{stat.label}</div>
                <p className="text-xs text-muted font-medium leading-relaxed">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Suitable Target Matrix */}
      <section className="py-32 bg-deep text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-serif font-black mb-8 tracking-tight">適合誰進行 EFT？</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: MessageCircle, text: '經常因小事引發激烈爭執的伴侶' },
              { icon: Shield, text: '感到關係疏離、話不投機的夫妻' },
              { icon: Heart, text: '想提升孩子情緒調節能力的家長' },
              { icon: Zap, text: '在人際關係中感到不安、焦慮者' },
              { icon: Search, text: '曾受過情感傷害、難以信任他人者' },
              { icon: Users, text: '正在經歷生活或生命轉換期的個人' }
            ].map((item, i) => (
              <div key={i} className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] flex items-center gap-6 group hover:bg-white/10 transition-all">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-accent/80 group-hover:bg-accent group-hover:text-deep transition-all">
                  <item.icon size={20} />
                </div>
                <span className="text-lg font-bold text-white/80">{item.text}</span>
              </div>
            ))}
          </div>

          <div className="mt-32 text-center">
            <h3 className="text-3xl font-black mb-12 tracking-tight">準備好開啟情感修復之旅了嗎？</h3>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/find-therapist" className="px-12 py-5 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20">
                尋找認證治療師
              </Link>
              <Link to="/courses" className="px-12 py-5 bg-white/10 text-white border border-white/20 font-black rounded-2xl hover:bg-white/20 transition-all">
                查看認證課程
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
