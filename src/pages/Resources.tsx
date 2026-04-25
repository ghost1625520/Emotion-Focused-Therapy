// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Download, FileText, Search, ExternalLink, Filter, Lock } from 'lucide-react';
import { dataService } from '../lib/dataService';

export function Resources() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [resources, setResources] = useState<any[]>([]);

  useEffect(() => {
    let mounted = true;
    dataService.getResources()
      .then(res => { if (mounted) setResources(res || []); })
      .catch(console.error);
    return () => { mounted = false; };
  }, []);

  const categories = ['all', '臨床工具', '評估工具', '行政表單', '學術研究'];

  const filteredResources = resources.filter(r => 
    (activeTab === 'all' || r.category === activeTab) &&
    r.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDownload = (res: any) => {
    // In a real app, this would trigger a download and log to DB
    console.log(`Downloading: ${res.title}`);
    // Using a non-blocking console log instead of alert for better UX in some environments, 
    // but here I'll just show how it would work.
  };

  return (
    <div className="bg-ivory min-h-screen pt-20">
      {/* Header */}
      <section className="bg-deep py-24 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-5xl font-black mb-6 tracking-tight"
            >
              專業資源中心
            </motion.h1>
            <p className="text-xl text-white/80 font-medium leading-relaxed">
              為 EFT 治療師與專業人員提供的核心工具。在這裡，您可以找到經過學會審核的評估量表、臨床技術清單及相關學術資源。
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/4"></div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-border/50 mb-12">
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <div className="relative flex-grow">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-primary" size={20} />
              <input 
                type="text" 
                placeholder="搜尋資源名稱或關鍵字..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-14 pr-6 py-4 bg-secondary/50 border border-border rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium"
              />
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all border ${
                  activeTab === cat 
                    ? 'bg-primary text-white border-primary shadow-lg' 
                    : 'bg-white text-muted border-border hover:bg-secondary'
                }`}
              >
                {cat === 'all' ? '全部資源' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-32">
          {filteredResources.map((res) => (
            <motion.div 
              key={res.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-[2.5rem] border border-border shadow-xl hover:shadow-2xl transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                    <FileText size={28} />
                  </div>
                  <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-black text-muted uppercase tracking-widest">{res.type}</span>
                </div>
                <h3 className="text-xl font-black text-deep mb-3 leading-tight group-hover:text-primary transition-colors">{res.title}</h3>
                <div className="flex gap-4 mb-6 text-[10px] font-black text-muted uppercase tracking-widest">
                   <span className="flex items-center gap-1"><Filter size={12} className="text-accent" /> {res.category}</span>
                   <span>{res.size}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                <div className="text-[10px] font-bold text-muted">最後更新: {res.date}</div>
                <button 
                  onClick={() => handleDownload(res)}
                  className="flex items-center gap-2 text-xs font-black text-primary hover:text-primary-dark transition-all uppercase tracking-widest"
                >
                  <Download size={14} /> 下載資源
                </button>
              </div>
            </motion.div>
          ))}
          
          {/* Member Exclusive Teaser */}
          <div className="bg-deep rounded-[2.5rem] p-10 text-white flex flex-col justify-center items-center text-center border-4 border-primary/20 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-[4rem]"></div>
            <Lock size={48} className="text-primary mb-6" />
            <h3 className="text-xl font-black mb-4 tracking-tight">更多專業資源</h3>
            <p className="text-sm text-white/70 mb-8 leading-relaxed font-medium">成為認證會員後，即可解鎖完整 EFT 手冊、治療錄影範例及進階研究資源。</p>
            <button className="px-8 py-3 bg-white text-deep text-[10px] font-black rounded-xl hover:bg-primary transition-all uppercase tracking-widest">
              立即申請入會
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
