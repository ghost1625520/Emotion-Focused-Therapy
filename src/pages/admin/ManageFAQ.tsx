// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { HelpCircle, Plus, Trash2, Edit2, Save, X, Search } from 'lucide-react';
import { dataService, FAQItem, Taxonomy } from '../../lib/dataService';
import { useRealtimeRefresh } from '../../hooks/useRealtimeRefresh';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useToastContext } from '../../context/ToastContext';
import { cn } from '../../lib/utils';

export function ManageFAQ() {
  const { hasPermission, loading } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToastContext();
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [taxonomies, setTaxonomies] = useState<Taxonomy[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFAQ, setEditingFAQ] = useState<FAQItem | null>(null);
  const [formData, setFormData] = useState<Partial<FAQItem>>({ category: '', q: '', a: '' });

  useEffect(() => {
    if (!loading && !hasPermission('manageFAQ')) {
      navigate('/admin/dashboard');
    }
  }, [hasPermission, loading, navigate]);

  const fetchData = async () => {
    try {
      const [faqsData, taxData] = await Promise.all([
        dataService.getFAQs(),
        dataService.getTaxonomies()
      ]);
      setFaqs(faqsData || []);
      setTaxonomies(taxData || []);
    } catch (err) {
      console.error('Failed to fetch FAQ data:', err);
    }
  };

  useEffect(() => { fetchData(); }, []);
  useRealtimeRefresh('faqs', fetchData);

  const faqTaxonomy = taxonomies.find(t => t.type === 'faq');
  const categoryOptions = faqTaxonomy?.options.map(o => o.label) ?? ['關於課程', '會員相關', '認證路徑', '其他問題'];
  const defaultCategory = categoryOptions[0] ?? '關於課程';

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.q || !formData.a) return;
    const isNew = !editingFAQ;
    const newFAQ: FAQItem = {
      id: editingFAQ?.id || Date.now().toString(),
      category: formData.category || defaultCategory,
      question: formData.q,
      answer: formData.a,
    };
    try {
      await dataService.saveFAQ(newFAQ);
      await fetchData();
      setIsModalOpen(false);
      setEditingFAQ(null);
      setFormData({ category: defaultCategory, q: '', a: '' });
      addToast('success', isNew ? '常見問題已成功新增' : '常見問題已成功更新');
      await dataService.logActivity({ 
        action: `${isNew ? '新增' : '更新'} FAQ: ${newFAQ.question.slice(0, 20)}...`, 
        module: 'FAQ', 
        status: 'success' 
      });
    } catch {
      addToast('error', '儲存失敗，請再試一次');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('確定要刪除此常見問題嗎？')) {
      try {
        const item = faqs.find(f => f.id === id);
        await dataService.deleteFAQ(id);
        await fetchData();
        addToast('success', '常見問題已刪除');
        await dataService.logActivity({ 
          action: `刪除 FAQ: ${item?.question.slice(0, 20)}...`, 
          module: 'FAQ', 
          status: 'warning' 
        });
      } catch (err) {
        addToast('error', '刪除失敗');
      }
    }
  };

  const openEdit = (faq: FAQItem) => {
    setEditingFAQ(faq);
    setFormData({
      category: faq.category,
      q: faq.question,
      a: faq.answer
    });
    setIsModalOpen(true);
  };

  const openNew = () => {
    setEditingFAQ(null);
    setFormData({ category: defaultCategory, q: '', a: '' });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingFAQ(null);
    setFormData({ category: defaultCategory, q: '', a: '' });
  };

  const filteredFAQs = faqs.filter(f =>
    f.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const grouped = categoryOptions.reduce<Record<string, FAQItem[]>>((acc, cat) => {
    const items = filteredFAQs.filter(f => f.category === cat);
    if (items.length > 0) acc[cat] = items;
    return acc;
  }, {});

  filteredFAQs.forEach(f => {
    if (!categoryOptions.includes(f.category) && !grouped[f.category]) {
      grouped[f.category] = filteredFAQs.filter(fi => fi.category === f.category);
    }
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-deep tracking-tight mb-2">常見問題管理</h1>
          <p className="text-muted font-medium">新增、編輯並分類學會的常見問答內容，共 <span className="font-black text-primary">{faqs.length}</span> 則。</p>
        </div>
        <button
          onClick={openNew}
          className="flex items-center gap-2 px-8 py-4 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 uppercase tracking-widest text-xs"
        >
          <Plus size={20} /> 新增問題
        </button>
      </header>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-muted" size={20} />
        <input
          type="text"
          placeholder="搜尋問題、回答或分類..."
          className="w-full pl-14 pr-8 py-5 bg-white border border-border rounded-[2rem] focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all shadow-sm font-medium text-content"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* List */}
      {Object.keys(grouped).length > 0 ? (
        <div className="space-y-8">
          {(Object.entries(grouped) as [string, FAQItem[]][]).map(([category, items]) => (
            <div key={category} className="bg-white rounded-[3rem] border border-border shadow-sm overflow-hidden">
              <div className="px-10 py-5 bg-secondary border-b border-border flex items-center gap-3">
                <HelpCircle size={16} className="text-primary" />
                <span className="text-[10px] font-black text-muted uppercase tracking-widest">{category}</span>
                <span className="ml-auto px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-black rounded-lg">{items.length} 則</span>
              </div>
              <div className="divide-y divide-border">
                {items.map(faq => (
                  <div key={faq.id} className="flex justify-between items-start gap-6 px-10 py-7 hover:bg-secondary/20 transition-colors group">
                    <div className="flex-grow space-y-2 min-w-0">
                      <p className="font-black text-deep tracking-tight leading-snug">Q：{faq.question}</p>
                      <p className="text-sm text-muted font-medium leading-relaxed line-clamp-2">A：{faq.answer}</p>
                    </div>
                    <div className="flex gap-2 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity pt-1">
                      <button
                        onClick={() => openEdit(faq)}
                        className="p-3 text-muted hover:text-primary hover:bg-secondary rounded-xl transition-all border border-transparent hover:border-border shadow-sm"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(faq.id)}
                        className="p-3 text-muted hover:text-red-500 hover:bg-red-50 rounded-xl transition-all border border-transparent hover:border-red-100 shadow-sm"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-20 text-center bg-white rounded-[3rem] border border-border shadow-sm">
          <HelpCircle size={40} className="text-border mx-auto mb-4" />
          <p className="text-muted font-black text-sm uppercase tracking-widest">
            {searchTerm ? '找不到符合條件的問題' : '尚未新增任何常見問題'}
          </p>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-deep/40 backdrop-blur-md">
          <div className="max-w-2xl w-full bg-white rounded-[4rem] shadow-2xl p-12 border border-border">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-black text-deep tracking-tight">
                {editingFAQ ? '編輯常見問題' : '新增常見問題'}
              </h2>
              <button onClick={closeModal} className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-muted hover:bg-border transition-colors">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">分類</label>
                <select
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                  className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content"
                >
                  {categoryOptions.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">問題 (Q)</label>
                <input
                  type="text"
                  value={formData.q}
                  onChange={e => setFormData({ ...formData, q: e.target.value })}
                  className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-black text-deep tracking-tight"
                  placeholder="請輸入問題..."
                  required
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">回答 (A)</label>
                <textarea
                  value={formData.a}
                  onChange={e => setFormData({ ...formData, a: e.target.value })}
                  rows={5}
                  className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content leading-relaxed resize-none"
                  placeholder="請輸入回答內容..."
                  required
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={closeModal} className="flex-1 py-5 bg-secondary text-muted font-black rounded-2xl hover:bg-border transition-all uppercase tracking-widest text-xs">取消</button>
                <button type="submit" className="flex-1 py-5 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 uppercase tracking-widest text-xs flex items-center justify-center gap-2">
                  <Save size={16} /> 儲存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
