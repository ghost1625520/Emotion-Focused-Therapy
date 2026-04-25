import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, Download, ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import { dataService, NewsItem, Taxonomy } from '../../lib/dataService';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useToastContext } from '../../context/ToastContext';
import { useRealtimeRefresh } from '../../hooks/useRealtimeRefresh';

type SortField = 'date' | 'category' | 'title';
type SortDir = 'asc' | 'desc';

function toDateInput(date: string): string {
  return date.replace(/\//g, '-');
}

function fromDateInput(date: string): string {
  return date.replace(/-/g, '/');
}

function exportCSV(news: NewsItem[]) {
  const header = ['ID', '標題', '分類', '日期'];
  const rows = news.map(n => [n.id, `"${n.title.replace(/"/g, '""')}"`, n.category, n.date]);
  const csv = [header, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `news_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function ManageNews() {
  const { hasPermission, loading } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToastContext();
  const [news, setNews] = useState<NewsItem[]>([]);
  const [taxonomies, setTaxonomies] = useState<Taxonomy[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [currentItem, setCurrentItem] = useState<NewsItem | null>(null);
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  useEffect(() => {
    if (!loading && !hasPermission('manageNews')) {
      navigate('/admin/dashboard');
    }
  }, [hasPermission, loading, navigate]);

  const fetchData = async () => {
    try {
      const [newsData, taxData] = await Promise.all([
        dataService.getNews(),
        dataService.getTaxonomies()
      ]);
      setNews(newsData);
      setTaxonomies(taxData);
    } catch (err) {
      console.error('Failed to fetch news management data:', err);
    }
  };

  useEffect(() => { fetchData(); }, []);
  useRealtimeRefresh('news_items', fetchData);

  const newsTaxonomy = taxonomies.find(t => t.type === 'news');

  const handleDelete = async (id: string) => {
    if (window.confirm('確定要刪除這則消息嗎？')) {
      try {
        const item = news.find(n => n.id === id);
        await dataService.deleteNews(id);
        await fetchData(); // Refresh list
        addToast('success', '消息已成功刪除');
        await dataService.logActivity(
          `刪除消息: ${item?.title || id}`, 
          'News', 
          'warning' 
        );
      } catch (err) {
        addToast('error', '刪除失敗，請再試一次');
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentItem) {
      try {
        const isNew = !currentItem.id;
        const itemToSave = { ...currentItem, date: fromDateInput(currentItem.date) };
        await dataService.saveNews(itemToSave);
        await fetchData(); // Refresh list
        setIsEditing(false);
        setCurrentItem(null);
        addToast('success', isNew ? '新消息已成功發布' : '消息已成功更新');
        await dataService.logActivity(
          `${isNew ? '發布' : '更新'}消息: ${itemToSave.title}`, 
          'News', 
          'success' 
        );
      } catch (err) {
        addToast('error', '儲存失敗，請再試一次');
      }
    }
  };

  function handleSort(field: SortField) {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  }

  function SortIcon({ field }: { field: SortField }) {
    if (sortField !== field) return <ChevronsUpDown size={12} className="opacity-40" />;
    return sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />;
  }

  const filteredNews = news.filter(n =>
    n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedNews = [...filteredNews].sort((a, b) => {
    let cmp = 0;
    if (sortField === 'date') cmp = a.date.localeCompare(b.date);
    else if (sortField === 'category') cmp = a.category.localeCompare(b.category);
    else cmp = a.title.localeCompare(b.title, 'zh-TW');
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const defaultCategory = newsTaxonomy?.options[0]?.label || '活動公告';

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-deep tracking-tight mb-2">最新消息管理</h1>
          <p className="text-muted font-medium">發布與編輯學會的最新動態、活動公告與專業資源。</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => exportCSV(news)}
            className="flex items-center gap-2 px-6 py-4 bg-white border border-border text-muted font-black rounded-2xl hover:bg-secondary transition-all text-xs uppercase tracking-widest shadow-sm"
          >
            <Download size={16} /> 匯出 CSV
          </button>
          <button
            onClick={() => {
              setCurrentItem({ id: '', title: '', category: defaultCategory, date: new Date().toISOString().slice(0, 10), excerpt: '', content: '', image: '' });
              setIsEditing(true);
            }}
            className="flex items-center gap-2 px-8 py-4 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 uppercase tracking-widest text-xs"
          >
            <Plus size={20} /> 新增消息
          </button>
        </div>
      </header>

      <div className="relative">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-muted" size={20} />
        <input
          type="text"
          placeholder="搜尋標題或分類..."
          className="w-full pl-14 pr-8 py-5 bg-white border border-border rounded-[2rem] focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all shadow-sm font-medium text-content"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-[3rem] border border-border shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-secondary border-b border-border">
            <tr>
              <th className="px-10 py-6">
                <button onClick={() => handleSort('date')} className="flex items-center gap-1 text-[10px] font-black text-muted uppercase tracking-widest hover:text-primary transition-colors">
                  日期 <SortIcon field="date" />
                </button>
              </th>
              <th className="px-10 py-6">
                <button onClick={() => handleSort('category')} className="flex items-center gap-1 text-[10px] font-black text-muted uppercase tracking-widest hover:text-primary transition-colors">
                  分類 <SortIcon field="category" />
                </button>
              </th>
              <th className="px-10 py-6">
                <button onClick={() => handleSort('title')} className="flex items-center gap-1 text-[10px] font-black text-muted uppercase tracking-widest hover:text-primary transition-colors">
                  標題 <SortIcon field="title" />
                </button>
              </th>
              <th className="px-10 py-6 text-[10px] font-black text-muted uppercase tracking-widest text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sortedNews.map((item) => (
              <tr key={item.id} className="hover:bg-secondary/30 transition-colors group">
                <td className="px-10 py-6 text-sm text-muted font-medium">{item.date}</td>
                <td className="px-10 py-6">
                  <span className="px-3 py-1.5 bg-accent/10 text-accent text-[10px] font-black rounded-lg uppercase tracking-widest border border-accent/10">
                    {item.category}
                  </span>
                </td>
                <td className="px-10 py-6 font-black text-deep tracking-tight">{item.title}</td>
                <td className="px-10 py-6">
                  <div className="flex justify-end gap-3">
                    <button
                      onClick={() => { setCurrentItem({ ...item, date: toDateInput(item.date) }); setIsEditing(true); }}
                      className="p-3 text-muted hover:text-primary hover:bg-secondary rounded-xl transition-all border border-transparent hover:border-border shadow-sm"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-3 text-muted hover:text-red-500 hover:bg-red-50 rounded-xl transition-all border border-transparent hover:border-red-100 shadow-sm"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {sortedNews.length === 0 && (
          <div className="p-20 text-center">
            <Search size={40} className="text-border mx-auto mb-4" />
            <p className="text-muted font-black text-sm uppercase tracking-widest">
              {searchTerm ? '找不到符合條件的消息' : '尚未新增任何消息'}
            </p>
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="mt-4 text-xs font-black text-primary uppercase tracking-widest hover:underline">
                清除搜尋
              </button>
            )}
          </div>
        )}
      </div>

      {isEditing && currentItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-deep/40 backdrop-blur-md">
          <div className="max-w-2xl w-full bg-white rounded-[4rem] shadow-2xl p-12 overflow-y-auto max-h-[90vh] border border-border">
            <h2 className="text-2xl font-black text-deep mb-10 tracking-tight">{currentItem.id ? '編輯消息' : '新增消息'}</h2>
            <form onSubmit={handleSave} className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">日期</label>
                  <input
                    type="date"
                    value={currentItem.date}
                    onChange={(e) => setCurrentItem({ ...currentItem, date: e.target.value })}
                    className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">分類</label>
                  <select
                    value={currentItem.category}
                    onChange={(e) => setCurrentItem({ ...currentItem, category: e.target.value })}
                    className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content appearance-none"
                  >
                    {newsTaxonomy?.options.map(opt => (
                      <option key={opt.id} value={opt.label}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">標題</label>
                <input
                  type="text"
                  value={currentItem.title}
                  onChange={(e) => setCurrentItem({ ...currentItem, title: e.target.value })}
                  className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-black text-deep tracking-tight"
                  required
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">摘要</label>
                <textarea
                  value={currentItem.excerpt}
                  onChange={(e) => setCurrentItem({ ...currentItem, excerpt: e.target.value })}
                  className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all h-32 font-medium text-content leading-relaxed"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">封面圖片</label>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <input
                      type="text"
                      value={currentItem.image}
                      onChange={(e) => setCurrentItem({ ...currentItem, image: e.target.value })}
                      className="flex-grow p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content"
                      placeholder="圖片網址或從右側上傳..."
                    />
                    <label className="shrink-0 px-8 py-5 bg-white border border-border text-primary rounded-2xl cursor-pointer hover:bg-secondary transition-all flex items-center gap-2 font-black text-xs uppercase tracking-widest shadow-sm">
                      上傳圖片
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            try {
                              const url = await dataService.uploadImage(file);
                              setCurrentItem({ ...currentItem, image: url });
                            } catch {
                              addToast('error', '圖片上傳失敗，請再試一次');
                            }
                          }
                        }}
                      />
                    </label>
                  </div>
                  {currentItem.image && (
                    <div className="aspect-video rounded-[2.5rem] overflow-hidden border border-border bg-secondary shadow-inner">
                      <img src={currentItem.image} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  )}
                </div>
              </div>
              <div className="flex justify-end gap-6 pt-8">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-10 py-4 text-muted font-black hover:bg-secondary rounded-2xl transition-all uppercase tracking-widest text-xs"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-10 py-4 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 uppercase tracking-widest text-xs"
                >
                  儲存發布
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
