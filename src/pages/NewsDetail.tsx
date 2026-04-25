import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, Tag, ArrowLeft, Share2, Heart, Clock, User } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { dataService, NewsItem } from '../lib/dataService';

export function NewsDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [news, setNews] = useState<NewsItem | null>(null);
  const [relatedNews, setRelatedNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    let mounted = true;
    if (id) {
      dataService.getNews().then(allNews => {
        if (!mounted) return;
        const item = allNews.find(n => n.id === id);
        if (item) {
          setNews(item);
          setRelatedNews(allNews.filter(n => n.id !== id).slice(0, 2));
        } else {
          navigate('/news');
        }
      }).catch(err => {
        console.error(err);
        if (mounted) navigate('/news');
      });
    }
    return () => { mounted = false; };
  }, [id, navigate]);

  if (!news) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-ivory">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="pt-20 pb-24 bg-ivory">
      {/* Header */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img 
          src={news.image || `https://picsum.photos/seed/${news.id}/1200/600`} 
          alt={news.title} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
          <div className="max-w-4xl mx-auto">
            <Link to="/news" className="inline-flex items-center gap-2 text-accent mb-6 hover:text-white transition-colors font-black uppercase tracking-widest text-xs">
              <ArrowLeft size={18} />
              返回最新消息
            </Link>
            <div className="flex items-center gap-4 mb-4">
              <span className="px-3 py-1 bg-accent text-white text-[10px] font-black rounded-full uppercase tracking-widest">
                {news.category}
              </span>
              <div className="flex items-center gap-2 text-white/80 text-xs font-bold">
                <Calendar size={14} />
                <span>{news.date}</span>
              </div>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight tracking-tight">
              {news.title}
            </h1>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl border border-border">
          <div className="prose prose-slate prose-lg max-w-none">
            <div className="text-content leading-relaxed whitespace-pre-wrap font-medium">
              {news.content || news.excerpt}
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-border flex justify-between items-center">
            <div className="flex items-center gap-6">
              <button className="flex items-center gap-2 text-muted hover:text-primary transition-colors font-black text-xs uppercase tracking-widest">
                <Heart size={20} />
                <span>收藏</span>
              </button>
              <button className="flex items-center gap-2 text-muted hover:text-primary transition-colors font-black text-xs uppercase tracking-widest">
                <Share2 size={20} />
                <span>分享</span>
              </button>
            </div>
            <div className="text-muted text-[10px] font-black uppercase tracking-widest">
              臺灣EFT治療學會 編輯部
            </div>
          </div>
        </div>

        {/* Related News Placeholder */}
        <div className="mt-20">
          <h3 className="text-2xl font-black text-deep mb-8 tracking-tight">更多相關消息</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedNews.map(item => (
              <Link key={item.id} to={`/news/${item.id}`} className="group">
                <div className="bg-white rounded-[2rem] overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all">
                  <div className="aspect-video overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-6">
                    <h4 className="font-black text-deep group-hover:text-primary transition-colors line-clamp-1 tracking-tight">{item.title}</h4>
                    <p className="text-muted text-xs mt-2 font-medium">{item.date}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
