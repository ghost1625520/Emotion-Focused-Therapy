import { motion } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { dataService, FAQItem } from '../lib/dataService';
import { useRealtimeRefresh } from '../hooks/useRealtimeRefresh';

interface AccordionItemProps {
  q: string;
  a: string;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ q, a }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-border last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex items-center justify-between text-left group"
      >
        <span className={`text-lg font-bold transition-colors leading-tight ${isOpen ? 'text-primary' : 'text-deep group-hover:text-primary'}`}>
          {q}
        </span>
        <div className={`shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center transition-all shadow-sm ${isOpen ? 'bg-primary text-white rotate-180' : 'bg-secondary text-muted'}`}>
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </div>
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px] pb-10' : 'max-h-0'}`}>
        <p className="text-content leading-relaxed font-medium text-sm">
          {a}
        </p>
      </div>
    </div>
  );
}

export function FAQ() {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [content, setContent] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchData = async () => {
    try {
      const [faqRes, pageContent] = await Promise.all([
        dataService.getFAQs(),
        dataService.getContent()
      ]);
      setFaqs(faqRes);
      const contentMap: Record<string, string> = {};
      pageContent.forEach((c: any) => { contentMap[c.key] = c.value; });
      setContent(contentMap);
    } catch (err) {
      console.error('Failed to fetch FAQ data:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);
  useRealtimeRefresh('faqs', fetchData);
  useRealtimeRefresh('pages_content', fetchData);

  const t = (key: string, defaultValue: string) => content[key] || defaultValue;

  const categories = [...new Set(faqs.map(f => f.category))];

  return (
    <div className="pt-20 pb-24 bg-ivory min-h-screen">
      {/* Header */}
      <section className="bg-deep py-32 mb-20 text-center relative overflow-hidden border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-10 border border-primary/20">
              <HelpCircle size={40} className="text-primary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight leading-tight">
              {t('faq_title', '常見問題')}
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
              {t('faq_subtitle', '為您解答關於 EFT 學習、認證與學會運作的常見疑問。')}
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-20">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 space-y-4">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="text-muted font-black uppercase tracking-widest text-xs">正在載入常見問題...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-32 space-y-4 text-center">
              <p className="text-red-500 font-black text-lg">載入常見問題時發生錯誤</p>
              <button onClick={() => window.location.reload()} className="text-xs font-black text-primary uppercase tracking-widest hover:underline">重新整理</button>
            </div>
          ) : categories.length === 0 ? (
            <div className="text-center py-24 bg-white rounded-[4rem] border-2 border-dashed border-border shadow-inner">
              <p className="text-muted font-black uppercase tracking-widest text-sm">目前尚無常見問題</p>
            </div>
          ) : (
            categories.map((category, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <h2 className="text-sm font-black text-primary uppercase tracking-[0.3em] mb-10 flex items-center gap-4">
                  <span className="w-12 h-[2px] bg-accent"></span>
                  {category}
                </h2>
                <div className="bg-white rounded-[3rem] border border-border px-10 shadow-xl">
                  {faqs.filter(f => f.category === category).map((faq, idx) => (
                    <AccordionItem key={idx} q={(faq as any).question || (faq as any).q} a={(faq as any).answer || (faq as any).a} />
                  ))}
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Still have questions? */}
        <div className="mt-32 p-16 bg-secondary rounded-[4rem] text-center border border-border shadow-2xl relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-black text-deep mb-6 tracking-tight">
              {t('faq_footer_title', '還有其他問題嗎？')}
            </h2>
            <p className="text-content mb-12 max-w-xl mx-auto font-medium leading-relaxed">
              {t('faq_footer_text', '如果您沒找到需要的答案，歡迎直接與我們聯繫。')}
            </p>
            <a 
              href="/contact" 
              className="inline-block px-12 py-5 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark hover:shadow-2xl transition-all uppercase tracking-widest text-sm"
            >
              聯絡我們
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

