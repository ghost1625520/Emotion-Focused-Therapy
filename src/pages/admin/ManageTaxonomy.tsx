import React, { useState, useEffect } from 'react';
import { 
  Save, 
  Plus, 
  Trash2, 
  Tag, 
  ChevronRight,
  FolderOpen,
  Settings2,
  Hash
} from 'lucide-react';
import { dataService, Taxonomy } from '../../lib/dataService';
import { cn } from '../../lib/utils';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export function ManageTaxonomy() {
  const { hasPermission, loading } = useAuth();
  const navigate = useNavigate();
  const [taxonomies, setTaxonomies] = useState<Taxonomy[]>([]);
  const [selectedTaxonomy, setSelectedTaxonomy] = useState<Taxonomy | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    if (!loading && !hasPermission('manageTaxonomy')) {
      navigate('/admin/dashboard');
    }
  }, [hasPermission, loading, navigate]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Fetching taxonomies...');
        const allTaxonomies = await dataService.getTaxonomies();
        console.log('Taxonomies loaded:', allTaxonomies);
        setTaxonomies(allTaxonomies || []);
        if (allTaxonomies && allTaxonomies.length > 0 && !selectedTaxonomy) {
          setSelectedTaxonomy(allTaxonomies[0]);
        }
      } catch (err) {
        console.error('Failed to fetch taxonomies:', err);
      }
    };
    fetchData();
  }, [loading]); // Add loading as dependency to wait for auth

  const handleSave = async () => {
    if (selectedTaxonomy) {
      try {
        await dataService.saveTaxonomy(selectedTaxonomy);
        const allTaxonomies = await dataService.getTaxonomies();
        setTaxonomies(allTaxonomies);
        setMessage({ type: 'success', text: '分類已儲存' });
        await dataService.logActivity(
          `更新分類設定: ${selectedTaxonomy.name}`, 
          'System', 
          'success' 
        );
        setTimeout(() => setMessage(null), 3000);
      } catch (err) {
        setMessage({ type: 'error', text: '儲存失敗' });
      }
    }
  };

  const handleAddOption = () => {
    if (!selectedTaxonomy) return;
    // Prevent duplicate labels
    const base = '新分類';
    let label = base;
    let counter = 1;
    while (selectedTaxonomy.options.some(o => o.label === label)) {
      label = `${base} ${counter++}`;
    }
    const newOption = {
      id: Math.random().toString(36).substr(2, 9),
      label,
      slug: `new-category-${counter}`,
      color: '#8A9FA8'
    };
    setSelectedTaxonomy({
      ...selectedTaxonomy,
      options: [...selectedTaxonomy.options, newOption]
    });
  };

  const handleUpdateOption = (id: string, updates: any) => {
    if (!selectedTaxonomy) return;
    const updatedOptions = selectedTaxonomy.options.map(opt => 
      opt.id === id ? { ...opt, ...updates } : opt
    );
    setSelectedTaxonomy({ ...selectedTaxonomy, options: updatedOptions });
  };

  const handleDeleteOption = (id: string) => {
    if (!selectedTaxonomy) return;
    if (selectedTaxonomy.options.length <= 1) return; // Cannot delete last option
    if (!window.confirm('確定要刪除此分類嗎？')) return;
    const updatedOptions = selectedTaxonomy.options.filter(opt => opt.id !== id);
    setSelectedTaxonomy({ ...selectedTaxonomy, options: updatedOptions });
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-black text-deep flex items-center gap-4 tracking-tight">
          <Tag className="text-accent" size={32} /> 
          自主分類管理
        </h1>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-2xl hover:bg-primary-dark transition-all font-black shadow-xl shadow-primary/20 uppercase tracking-widest text-xs"
        >
          <Save size={18} /> 儲存變更
        </button>
      </div>

      {message && (
        <div className={cn(
          "p-6 rounded-3xl font-black text-center border uppercase tracking-widest text-xs animate-in fade-in slide-in-from-top-2",
          message.type === 'success' ? "bg-green-50 text-green-600 border-green-100" : "bg-red-50 text-red-600 border-red-100"
        )}>
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Sidebar: Taxonomy List */}
        <div className="lg:col-span-1 space-y-6">
          <h3 className="text-[10px] font-black text-muted uppercase tracking-widest ml-2">分類類型</h3>
          <div className="space-y-3">
            {taxonomies.map(tax => (
              <button
                key={tax.id}
                onClick={() => setSelectedTaxonomy(tax)}
                className={cn(
                  "w-full flex items-center justify-between p-5 rounded-[2rem] border transition-all font-black text-xs uppercase tracking-widest",
                  selectedTaxonomy?.id === tax.id 
                    ? "bg-primary text-white border-primary shadow-xl shadow-primary/20" 
                    : "bg-white text-muted border-border hover:border-primary/30 hover:bg-secondary/30"
                )}
              >
                <div className="flex items-center gap-3">
                  <FolderOpen size={18} />
                  {tax.name}
                </div>
                <ChevronRight size={16} className={selectedTaxonomy?.id === tax.id ? "opacity-100" : "opacity-0"} />
              </button>
            ))}
          </div>
        </div>

        {/* Main Content: Options List */}
        <div className="lg:col-span-3 space-y-8">
          {selectedTaxonomy && (
            <>
              <div className="bg-white p-10 rounded-[3rem] border border-border shadow-sm space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-[10px] font-black text-muted uppercase tracking-widest flex items-center gap-2">
                    <Settings2 size={14} /> {selectedTaxonomy.name} 設定
                  </h3>
                  <button 
                    onClick={handleAddOption}
                    className="flex items-center gap-2 px-6 py-3 bg-secondary text-primary rounded-xl hover:bg-primary hover:text-white transition-all text-[10px] font-black uppercase tracking-widest border border-border"
                  >
                    <Plus size={14} /> 新增分類項
                  </button>
                </div>

                <div className="space-y-4">
                  {selectedTaxonomy.options.length === 0 && (
                    <div className="py-16 text-center rounded-[2rem] border-2 border-dashed border-border">
                      <Hash size={32} className="text-border mx-auto mb-3" />
                      <p className="text-muted font-black text-[10px] uppercase tracking-widest mb-3">尚無任何分類項目</p>
                      <button onClick={handleAddOption} className="text-xs font-black text-primary uppercase tracking-widest hover:underline">
                        新增第一個分類
                      </button>
                    </div>
                  )}
                  {selectedTaxonomy.options.map((opt) => (
                    <div key={opt.id} className="flex gap-6 items-center bg-secondary/30 p-6 rounded-[2rem] border border-border group transition-all hover:bg-secondary/50">
                      <div className="shrink-0 w-12 h-12 bg-white rounded-2xl border border-border flex items-center justify-center text-muted shadow-sm">
                        <Hash size={20} />
                      </div>
                      <div className="flex-grow grid grid-cols-3 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-muted uppercase tracking-widest ml-1">顯示名稱</label>
                          <input 
                            type="text" 
                            value={opt.label}
                            onChange={(e) => handleUpdateOption(opt.id, { label: e.target.value })}
                            className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-black text-deep tracking-tight outline-none focus:border-primary transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-muted uppercase tracking-widest ml-1">路徑 (Slug)</label>
                          <input 
                            type="text" 
                            value={opt.slug}
                            onChange={(e) => handleUpdateOption(opt.id, { slug: e.target.value })}
                            className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-medium text-content outline-none focus:border-primary transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-muted uppercase tracking-widest ml-1">標籤顏色</label>
                          <div className="flex gap-3">
                            <input 
                              type="color" 
                              value={opt.color}
                              onChange={(e) => handleUpdateOption(opt.id, { color: e.target.value })}
                              className="w-12 h-11 p-1 border border-border bg-white rounded-xl cursor-pointer shadow-sm"
                            />
                            <input 
                              type="text" 
                              value={opt.color}
                              onChange={(e) => handleUpdateOption(opt.id, { color: e.target.value })}
                              className="flex-grow px-4 py-3 bg-white border border-border rounded-xl text-xs font-mono font-black text-muted outline-none focus:border-primary transition-all"
                            />
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteOption(opt.id)}
                        disabled={selectedTaxonomy.options.length <= 1}
                        title={selectedTaxonomy.options.length <= 1 ? '至少保留一個分類項目' : '刪除此分類'}
                        className={cn(
                          "shrink-0 p-3 rounded-xl transition-all border shadow-sm opacity-0 group-hover:opacity-100",
                          selectedTaxonomy.options.length <= 1
                            ? "text-border border-transparent cursor-not-allowed"
                            : "text-muted hover:text-red-500 hover:bg-red-50 border-transparent hover:border-red-100"
                        )}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-10 bg-ivory rounded-[3rem] border border-border shadow-inner">
                <h4 className="text-[10px] font-black text-muted uppercase mb-6 tracking-widest ml-1">前台預覽效果</h4>
                <div className="flex flex-wrap gap-4">
                  {selectedTaxonomy.options.map(opt => (
                    <span 
                      key={opt.id}
                      style={{ backgroundColor: `${opt.color}15`, color: opt.color }}
                      className="px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-current/20 shadow-sm"
                    >
                      {opt.label}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
