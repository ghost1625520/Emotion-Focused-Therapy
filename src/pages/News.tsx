import { motion } from 'motion/react';
import { Calendar, ArrowRight, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect, useMemo } from 'react';
import { dataService, NewsItem } from '../lib/dataService';
import { cn } from '../lib/utils';

const ITEMS_PER_PAGE = 6;

export function News() {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('全部');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const data = await dataService.getNews();
        setNewsItems(data);
      } catch (err) {
        console.error('Failed to fetch news:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(newsItems.map(n => n.category)));
    return ['全部', ...cats];
  }, [newsItems]);

  const filteredNews = useMemo(() => {
    return newsItems.filter(item => {
      const matchesCategory = activeCategory === '全部' || item.category === activeCategory;
      const matchesSearch =
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [newsItems, activeCategory, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredNews.length / ITEMS_PER_PAGE));
  const pagedNews = filteredNews.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="pt-20 pb-24 bg-ivory min-h-screen">
      {/* Header */}
      <section className="bg-secondary py-20 mb-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h1 className="text-4xl font-black text-deep mb-4 tracking-tight">最新消息</h1>
              <p className="text-lg text-content max-w-xl font-medium">
                掌握學會動態、課程資訊與專業資源更新。
              </p>
            </div>
            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="搜尋消息..."
                className="w-full pl-12 pr-6 py-4 bg-white border border-border rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mt-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={cn(
                  'px-5 py-2 rounded-xl text-xs font-black transition-all uppercase tracking-widest',
                  activeCategory === cat
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'bg-white border border-border text-muted hover:bg-white hover:text-primary'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-muted font-black uppercase tracking-widest text-xs">正在載入最新消息...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4 text-center">
            <p className="text-red-500 font-black text-lg">載入消息時發生錯誤</p>
            <button onClick={() => window.location.reload()} className="text-xs font-black text-primary uppercase tracking-widest hover:underline">重新整理</button>
          </div>
        ) : pagedNews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {pagedNews.map((item) => (
              <motion.article
                key={item.id}
                whileHover={{ y: -10 }}
                className="flex flex-col h-full bg-white border border-border rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all group"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={item.image || `https://picsum.photos/seed/${item.id}/800/400`}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-3 py-1 bg-accent/10 text-accent text-[10px] font-black rounded-full uppercase tracking-widest">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-2 text-muted text-xs font-bold">
                      <Calendar size={14} />
                      <span>{item.date}</span>
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-deep mb-4 group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                    {item.title}
                  </h2>
                  <p className="text-content text-sm leading-relaxed mb-8 line-clamp-3 font-medium">
                    {item.excerpt}
                  </p>
                  <div className="mt-auto pt-6 border-t border-secondary">
                    <Link
                      to={`/news/${item.id}`}
                      className="flex items-center gap-2 text-primary font-black hover:gap-3 transition-all text-sm uppercase tracking-widest"
                    >
                      閱讀全文
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-[3rem] border border-border">
            <Search size={48} className="text-muted/30 mx-auto mb-4" />
            <p className="font-black text-deep text-xl mb-2">找不到相關消息</p>
            <p className="text-muted font-medium">請嘗試更換關鍵字或選擇其他分類</p>
            <button
              onClick={() => { setActiveCategory('全部'); setSearchTerm(''); }}
              className="mt-6 text-primary font-black uppercase tracking-widest text-xs"
            >
              清除篩選條件
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-20 flex items-center justify-center gap-2">
            <button
              onClick={() => goToPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="w-12 h-12 rounded-2xl bg-white border border-border text-muted flex items-center justify-center hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              aria-label="上一頁"
            >
              <ChevronLeft size={18} />
            </button>

            {pageNumbers.map(n => (
              <button
                key={n}
                onClick={() => goToPage(n)}
                className={cn(
                  'w-12 h-12 rounded-2xl font-black transition-all text-sm',
                  n === currentPage
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'bg-white border border-border text-muted hover:bg-secondary'
                )}
              >
                {n}
              </button>
            ))}

            <button
              onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="w-12 h-12 rounded-2xl bg-white border border-border text-muted flex items-center justify-center hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              aria-label="下一頁"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}

        {filteredNews.length > 0 && (
          <p className="text-center text-xs text-muted font-medium mt-4">
            共 {filteredNews.length} 篇，第 {currentPage} / {totalPages} 頁
          </p>
        )}
      </div>
    </div>
  );
}
