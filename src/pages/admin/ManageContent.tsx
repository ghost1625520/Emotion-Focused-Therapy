// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { 
  Save, 
  Plus, 
  Trash2, 
  MoveUp, 
  MoveDown, 
  Eye, 
  EyeOff, 
  Layout, 
  ChevronRight,
  Settings,
  Edit3,
  Monitor,
  Smartphone,
  Copy,
  Type,
  Image as ImageIcon,
  Columns,
  Square,
  Grid,
  Play,
  HelpCircle,
  BarChart3,
  Users,
  Mail,
  Search,
  Globe,
  FileText,
  X,
  Bell,
  BookOpen,
  Video,
  MousePointer2,
  Hash,
  Upload
} from 'lucide-react';
import { dataService, DynamicPage, PageBlock, BlockType } from '../../lib/dataService';
import { PageRenderer } from '../../components/PageRenderer';
import { cn } from '../../lib/utils';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useToastContext } from '../../context/ToastContext';

const BLOCK_METADATA: Record<BlockType, { label: string, icon: any, desc: string, category: 'layout' | 'content' | 'dynamic' | 'other' }> = {
  hero: { label: '首頁大圖 (Hero)', icon: Layout, desc: '全螢幕的大圖與標題，適合頁面最上方', category: 'layout' },
  banner: { label: '橫幅 (Banner)', icon: Square, desc: '較窄的背景圖與文字，適合章節開頭', category: 'layout' },
  split: { label: '左右佈局 (Split)', icon: Columns, desc: '圖片與文字左右並排，可切換順序', category: 'layout' },
  text: { label: '純文字', icon: Type, desc: '標準文字內容，支援多行與對齊', category: 'layout' },
  image: { label: '單張圖片', icon: ImageIcon, desc: '展示單張大圖，可加說明文字', category: 'layout' },
  features: { label: '特色介紹', icon: Grid, desc: '三欄式的特色或功能介紹', category: 'content' },
  cta: { label: '行動呼籲', icon: Bell, desc: '顯眼的按鈕與標題，引導用戶點擊', category: 'other' },
  news_preview: { label: '最新消息預覽', icon: FileText, desc: '自動顯示最新的三則新聞', category: 'dynamic' },
  course_preview: { label: '課程預覽', icon: BookOpen, desc: '自動顯示最新的兩門課程', category: 'dynamic' },
  faq: { label: '常見問題', icon: HelpCircle, desc: '摺疊式的問答清單', category: 'content' },
  stats: { label: '數據統計', icon: BarChart3, desc: '展示關鍵數據指標', category: 'content' },
  video: { label: '影片嵌入', icon: Play, desc: '嵌入 YouTube 或 Vimeo 影片', category: 'content' },
  gallery: { label: '圖片網格', icon: ImageIcon, desc: '多張圖片的展示網格', category: 'content' },
  milestones: { label: '學會大紀事 (Timeline)', icon: Hash, desc: '以時間軸形式展示重要里程碑與發展歷程', category: 'content' },
  trainers_preview: { label: '師資預覽', icon: Users, desc: '自動顯示核心師資團隊', category: 'dynamic' },
  contact_form: { label: '聯絡表單', icon: Mail, desc: '內嵌的聯絡諮詢表單', category: 'other' },
  grid: { label: '自定義網格', icon: Grid, desc: '自定義欄位的網格佈局', category: 'layout' },
  custom: { label: '自定義區塊', icon: Plus, desc: '完全自定義標題與內容', category: 'content' },
  content: { label: '通用內容', icon: FileText, desc: '通用的內容區塊', category: 'layout' }
};

const PAGE_TEMPLATES: Record<string, PageBlock[]> = {
  about: [
    { id: 't1', type: 'hero', title: '關於我們', subtitle: '我們的願景與使命', image: 'https://picsum.photos/seed/about/1920/600', visible: true, order: 0 },
    { id: 't2', type: 'stats', title: '成長數據', items: [{label: '學員', value: '1000+'}, {label: '導師', value: '50+'}], visible: true, order: 1 }
  ],
  contact: [
    { id: 't1', type: 'banner', title: '聯絡我們', subtitle: '我們隨時為您提供協助', image: 'https://picsum.photos/seed/contact/1920/400', visible: true, order: 0 },
    { id: 't2', type: 'contact_form', title: '預約諮詢', subtitle: '填寫表單，我們將儘快聯絡您', visible: true, order: 1 }
  ],
  service: [
    { id: 't1', type: 'hero', title: '專業培訓課程', subtitle: '提升您的 EFT 臨床技能', image: 'https://picsum.photos/seed/service/1920/600', visible: true, order: 0 },
    { id: 't2', type: 'features', title: '核心課程特色', items: [{title: '實證研究', desc: '科學化教學'}, {title: '實務操演', desc: '手把手引導'}], visible: true, order: 1 }
  ]
};

export function ManageContent() {
  const { hasPermission, loading } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToastContext();
  const [pages, setPages] = useState<DynamicPage[]>([]);
  const [selectedPage, setSelectedPage] = useState<DynamicPage | null>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [showBlockPicker, setShowBlockPicker] = useState(false);
  const [blockCategory, setBlockCategory] = useState<'all' | 'layout' | 'content' | 'dynamic' | 'other'>('all');

  const BLOCK_CATEGORIES = [
    { id: 'all', label: '全部' },
    { id: 'layout', label: '基礎佈局' },
    { id: 'content', label: '內容展示' },
    { id: 'dynamic', label: '動態內容' },
    { id: 'other', label: '互動與其他' }
  ] as const;
  const [showPageSettings, setShowPageSettings] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [insertIndex, setInsertIndex] = useState<number | null>(null);
  const [isDirty, setIsDirty] = useState(false);
  const [uploadingId, setUploadingId] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !hasPermission('manageContent')) {
      navigate('/admin/dashboard');
    }
  }, [hasPermission, loading, navigate]);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  const fetchData = async () => {
    try {
      const allPages = await dataService.getPages();
      setPages(allPages);
      setSelectedPage(prev => {
        if (!prev) return allPages[0] ?? null;
        return allPages.find(p => p.id === prev.id) ?? prev;
      });
    } catch (err) {
      console.error('Failed to fetch pages:', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSavePage = async () => {
    if (selectedPage) {
      try {
        // Ensure data integrity before saving
        if (!selectedPage.blocks) selectedPage.blocks = [];
        
        const result = await dataService.savePage(selectedPage);
        
        // Refresh local state
        await fetchData();
        
        setIsDirty(false);
        setShowBlockPicker(false);
        setShowPageSettings(false);
        
        setMessage({ 
          type: result?.offline ? 'warning' : 'success', 
          text: result?.offline ? '⚠️ 頁面已儲存於瀏覽器 (資料庫同步失敗)' : '✅ 頁面儲存成功！' 
        });
        
        if (result?.offline) {
          console.warn('Saved to localStorage due to database error.');
        }

        await dataService.logActivity({ action: `儲存頁面: ${selectedPage.title}`, module: 'Content' }).catch(() => {});
        setTimeout(() => setMessage(null), 8000);
      } catch (err: any) {
        console.error('Critical save error:', err);
        setMessage({ type: 'error', text: `儲存失敗: ${err.message || '未知錯誤'}` });
        setTimeout(() => setMessage(null), 8000);
      }
    }
  };

  const handleAddBlock = (type: BlockType) => {
    if (!selectedPage) return;
    
    const newBlock: PageBlock = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      title: BLOCK_METADATA[type].label,
      subtitle: '請輸入副標題',
      content: '請輸入內容文字...',
      visible: true,
      order: selectedPage.blocks.length,
      bgColor: 'white',
      items: type === 'faq' ? [{ q: '問題？', a: '回答...' }] : 
             type === 'stats' ? [{ label: '項目', value: '100+' }] :
             type === 'gallery' ? [{ url: 'https://picsum.photos/seed/1/800/600', caption: '' }] : 
             type === 'features' ? [{ title: '特色標題', desc: '特色描述內容...' }] : 
             type === 'milestones' ? [{ date: '2024/01', title: '里程碑標題', desc: '詳細描述...' }] : [],
    };

    const newBlocks = [...selectedPage.blocks];
    if (insertIndex !== null) {
      newBlocks.splice(insertIndex, 0, newBlock);
    } else {
      newBlocks.push(newBlock);
    }

    const orderedBlocks = newBlocks.map((b, i) => ({ ...b, order: i }));
    setSelectedPage({ ...selectedPage, blocks: orderedBlocks });
    setShowBlockPicker(false);
    setInsertIndex(null);
    setIsDirty(true);
  };

  const openBlockPicker = (index?: number) => {
    setInsertIndex(index !== undefined ? index : null);
    setShowBlockPicker(true);
  };

  const handleUpdateBlock = (blockId: string, updates: Partial<PageBlock>) => {
    if (!selectedPage) return;
    
    const updatedBlocks = selectedPage.blocks.map(b => 
      b.id === blockId ? { ...b, ...updates } : b
    );
    setSelectedPage({ ...selectedPage, blocks: updatedBlocks });
    setIsDirty(true);
  };

  const handleDeleteBlock = async (blockId: string) => {
    if (!selectedPage) return;
    if (!window.confirm('確定要刪除此區塊嗎？')) return;
    
    const item = selectedPage.blocks.find(b => b.id === blockId);
    const updatedBlocks = selectedPage.blocks.filter(b => b.id !== blockId);
    setSelectedPage({ ...selectedPage, blocks: updatedBlocks });
    setIsDirty(true);
    await dataService.logActivity({ action: `刪除頁面區塊: ${item?.type}`, module: 'Content', status: 'warning' });
  };

  const handleMoveBlock = (index: number, direction: 'up' | 'down') => {
    if (!selectedPage) return;
    
    const newBlocks = [...selectedPage.blocks];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (targetIndex < 0 || targetIndex >= newBlocks.length) return;
    
    [newBlocks[index], newBlocks[targetIndex]] = [newBlocks[targetIndex], newBlocks[index]];
    
    const orderedBlocks = newBlocks.map((b, i) => ({ ...b, order: i }));
    setSelectedPage({ ...selectedPage, blocks: orderedBlocks });
    setIsDirty(true);
  };

  const handleDuplicateBlock = (block: PageBlock) => {
    if (!selectedPage) return;
    
    const newBlock: PageBlock = {
      ...block,
      id: Math.random().toString(36).substr(2, 9),
      order: selectedPage.blocks.length
    };

    setSelectedPage({
      ...selectedPage,
      blocks: [...selectedPage.blocks, newBlock]
    });
    setIsDirty(true);
  };

  const handleImageUpload = async (blockId: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploadingId(blockId);
      const publicUrl = await dataService.uploadImage(file);
      handleUpdateBlock(blockId, { image: publicUrl });
    } catch (err: any) {
      console.error('Upload Error Details:', err);
      addToast('error', `圖片上傳失敗：${err.message || '請稍後再試'}`);
    } finally {
      setUploadingId(null);
    }
  };

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
            <Layout className="text-secondary" /> 
            萬用頁面編輯器
          </h1>
          <div className="flex items-center gap-2">
            <select 
              value={selectedPage?.id || ''} 
              onChange={(e) => setSelectedPage(pages.find(p => p.id === e.target.value) || null)}
              className="px-4 py-2 bg-white border border-slate-200 rounded-xl font-bold text-sm outline-none focus:ring-2 focus:ring-secondary/20"
            >
              {pages.map(p => (
                <option key={p.id} value={p.id}>{p.title} ({p.slug})</option>
              ))}
            </select>

            <button 
              onClick={() => setShowPageSettings(!showPageSettings)}
              className={cn(
                "p-2 rounded-xl transition-all border shadow-sm",
                showPageSettings ? "bg-primary text-white border-primary" : "bg-white text-slate-400 border-slate-200 hover:border-primary hover:text-primary"
              )}
              title="頁面進階設定"
            >
              <Settings size={20} />
            </button>

            <div className="relative group">
              <button className="flex items-center gap-2 px-5 py-2.5 bg-deep border-2 border-white/10 rounded-xl text-sm font-black text-white hover:bg-slate-800 transition-all shadow-lg active:scale-95">
                <Layout size={18} /> 套用預設模板
              </button>
              <div className="absolute top-full left-0 mt-2 w-52 bg-white border border-slate-100 rounded-2xl shadow-2xl py-3 hidden group-hover:block animate-in fade-in zoom-in-95 duration-200 z-[60]">
                <div className="px-4 py-1 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">快速選擇架構</div>
                {Object.keys(PAGE_TEMPLATES).map(key => (
                  <button 
                    key={key}
                    onClick={() => {
                      if(window.confirm('套用模板將會覆蓋當前所有內容，確定嗎？')) {
                        setSelectedPage((prev: any) => prev ? {
                          ...prev, 
                          blocks: PAGE_TEMPLATES[key].map((b, i) => ({...b, id: Math.random().toString(36).substr(2, 9), order: i}))
                        } : prev);
                        setIsDirty(true);
                      }
                    }}
                    className="w-full text-left px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-accent border-l-4 border-transparent hover:border-accent transition-all capitalize"
                  >
                    {key === 'service' ? '✨ 服務/課程頁面' : key === 'contact' ? '✉️ 聯絡我們頁面' : '📖 關於學會頁面'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsPreviewMode(!isPreviewMode)}
            className={cn(
              "flex items-center gap-2 px-5 py-2.5 rounded-2xl font-black text-sm transition-all shadow-md border-2",
              isPreviewMode ? "bg-primary-dark text-white border-primary-dark" : "bg-white text-primary-dark border-primary-dark hover:bg-primary-dark hover:text-white"
            )}
          >
            {isPreviewMode ? <Edit3 size={18} /> : <Eye size={18} />}
            {isPreviewMode ? '回到編輯' : '即時預覽'}
          </button>
          <button 
            onClick={handleSavePage}
            className="flex items-center gap-3 px-8 py-2.5 bg-accent text-white rounded-2xl hover:bg-accent/80 transition-all font-black shadow-xl shadow-accent/30 active:scale-95 group"
          >
            <Save size={20} className="group-hover:rotate-12 transition-transform" /> 
            <span className="text-base tracking-tight">儲存並發佈頁面</span>
          </button>
        </div>
      </div>

      {message && (
        <div className={cn(
          "mb-4 p-4 rounded-xl font-bold text-sm animate-in fade-in slide-in-from-top-2",
          message.type === 'success' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
        )}>
          {message.text}
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-grow flex gap-6 overflow-hidden relative">
        {/* Editor Panel */}
        <div className={cn(
          "flex-grow overflow-y-auto pr-2 space-y-6 transition-all duration-500",
          isPreviewMode ? "w-0 opacity-0 pointer-events-none" : "w-1/2 opacity-100"
        )}>
          {selectedPage && (
            <>
              {/* Page Settings Overlay */}
              {showPageSettings && (
                <div className="bg-white p-8 rounded-[2.5rem] border-2 border-primary shadow-2xl space-y-8 animate-in zoom-in-95 duration-200">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                      <Settings className="text-secondary" /> 頁面進階設定
                    </h3>
                    <button onClick={() => setShowPageSettings(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                      <X size={20} />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b pb-2">基本資訊</h4>
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500">頁面顯示名稱</label>
                          <input 
                            type="text" 
                            value={selectedPage.title}
                            onChange={(e) => setSelectedPage({...selectedPage, title: e.target.value})}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-secondary transition-all"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500">網址路徑 (Slug)</label>
                          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                            <span className="text-slate-400 text-sm">/</span>
                            <input 
                              type="text" 
                              value={selectedPage.slug.replace(/^\//, '')}
                              onChange={(e) => setSelectedPage({...selectedPage, slug: '/' + e.target.value.replace(/^\//, '')})}
                              className="flex-grow bg-transparent outline-none text-sm"
                            />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500">發佈狀態</label>
                          <div className="flex gap-2">
                            {(['draft', 'published'] as const).map(s => (
                              <button
                                key={s}
                                onClick={() => setSelectedPage({...selectedPage, status: s})}
                                className={cn(
                                  "flex-grow py-2 rounded-xl text-xs font-bold border transition-all",
                                  selectedPage.status === s ? "bg-primary text-white border-primary" : "bg-white text-slate-500 border-slate-200 hover:border-primary"
                                )}
                              >
                                {s === 'draft' ? '草稿' : '已發佈'}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b pb-2 flex items-center gap-2">
                        <Search size={14} /> SEO 搜尋引擎優化
                      </h4>
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500">SEO 標題 (Meta Title)</label>
                          <input 
                            type="text" 
                            value={selectedPage.seo?.title || ''}
                            onChange={(e) => setSelectedPage({...selectedPage, seo: { ...selectedPage.seo, title: e.target.value }})}
                            placeholder={selectedPage.title}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-secondary transition-all"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500">SEO 描述 (Meta Description)</label>
                          <textarea 
                            value={selectedPage.seo?.description || ''}
                            onChange={(e) => setSelectedPage({...selectedPage, seo: { ...selectedPage.seo, description: e.target.value }})}
                            rows={3}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-secondary transition-all text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 flex justify-end">
                    <button 
                      onClick={() => setShowPageSettings(false)}
                      className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary-light transition-all"
                    >
                      完成設定
                    </button>
                  </div>
                </div>
              )}

              {/* Blocks List */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Layout size={14} /> 頁面區塊內容
                  </h3>
                  <button 
                    onClick={() => openBlockPicker()}
                    className="flex items-center gap-2 px-6 py-2.5 bg-accent text-white rounded-2xl hover:bg-accent/80 transition-all font-black text-sm shadow-xl shadow-accent/20 active:scale-95 group"
                  >
                    <Plus size={20} className="group-hover:rotate-90 transition-transform" /> 
                    新增模組區塊
                  </button>
                </div>

                {/* Block Picker Modal */}
                {showBlockPicker && (
                  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary/40 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-5xl rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[85vh]">
                      <div className="p-8 border-b border-slate-100 flex justify-between items-center shrink-0 bg-slate-50/50">
                        <div>
                          <h2 className="text-2xl font-bold text-primary">新增頁面模塊</h2>
                          <p className="text-slate-500 text-sm mt-1">選擇適合的模塊來快速構建您的頁面</p>
                        </div>
                        <button onClick={() => setShowBlockPicker(false)} className="p-3 hover:bg-white rounded-full text-slate-400 hover:text-primary transition-all shadow-sm">
                          <X size={24} />
                        </button>
                      </div>

                      {/* Category Tabs */}
                      <div className="px-8 py-4 bg-white border-b border-slate-100 flex gap-2 overflow-x-auto no-scrollbar shrink-0">
                        {BLOCK_CATEGORIES.map(cat => (
                          <button
                            key={cat.id}
                            onClick={() => setBlockCategory(cat.id)}
                            className={cn(
                              "px-6 py-2 rounded-full text-sm font-black transition-all whitespace-nowrap",
                              blockCategory === cat.id 
                                ? "bg-secondary text-white shadow-lg shadow-secondary/20" 
                                : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                            )}
                          >
                            {cat.label}
                          </button>
                        ))}
                      </div>
                      
                      <div className="p-8 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 bg-slate-50/30">
                        {(Object.entries(BLOCK_METADATA) as [BlockType, any][])
                          .filter(([_, meta]) => blockCategory === 'all' || meta.category === blockCategory)
                          .map(([type, meta]) => {
                          const Icon = meta.icon;
                          return (
                            <button 
                              key={type}
                              onClick={() => handleAddBlock(type)}
                              className="flex items-start gap-5 p-6 bg-white border border-slate-100 rounded-[2.5rem] hover:border-secondary hover:shadow-xl hover:-translate-y-1 transition-all text-left group relative overflow-hidden"
                            >
                              <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-full translate-x-8 -translate-y-8 group-hover:bg-secondary/5 transition-colors"></div>
                              <div className="relative z-10 w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-secondary group-hover:text-white transition-all shadow-sm shrink-0">
                                <Icon size={28} />
                              </div>
                              <div className="relative z-10">
                                <div className="font-bold text-primary mb-1 group-hover:text-secondary transition-colors">{meta.label}</div>
                                <div className="text-xs text-slate-500 leading-relaxed line-clamp-2">{meta.desc}</div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {selectedPage.blocks.map((block, index) => (
                  <React.Fragment key={block.id}>
                    <div 
                      className={cn(
                        "bg-white rounded-3xl border transition-all overflow-hidden",
                        block.visible ? "border-slate-100 shadow-sm" : "border-slate-200 opacity-60 grayscale"
                      )}
                    >
                    {/* Block Header */}
                    <div className="px-6 py-4 bg-slate-50/50 border-b border-slate-100 flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-primary shadow-sm border border-slate-100">
                          {React.createElement(BLOCK_METADATA[block.type]?.icon || Layout, { size: 16 })}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            {BLOCK_METADATA[block.type]?.label || block.type}
                          </span>
                          <span className="font-bold text-primary text-sm">{block.title || '未命名區塊'}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => handleMoveBlock(index, 'up')} className="p-1.5 text-slate-400 hover:text-primary transition-colors" title="上移"><MoveUp size={16} /></button>
                        <button onClick={() => handleMoveBlock(index, 'down')} className="p-1.5 text-slate-400 hover:text-primary transition-colors" title="下移"><MoveDown size={16} /></button>
                        <div className="w-px h-4 bg-slate-200 mx-1"></div>
                        <button onClick={() => handleDuplicateBlock(block)} className="p-1.5 text-slate-400 hover:text-primary transition-colors" title="複製"><Copy size={16} /></button>
                        <button onClick={() => handleUpdateBlock(block.id, { visible: !block.visible })} className="p-1.5 text-slate-400 hover:text-primary transition-colors" title={block.visible ? '隱藏' : '顯示'}>
                          {block.visible ? <Eye size={16} /> : <EyeOff size={16} />}
                        </button>
                        <button onClick={() => handleDeleteBlock(block.id)} className="p-1.5 text-slate-400 hover:text-red-500 transition-colors" title="刪除"><Trash2 size={16} /></button>
                      </div>
                    </div>

                    {/* Block Editor Body */}
                    <div className="p-8 space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500">區塊標題</label>
                          <input 
                            type="text" 
                            value={block.title}
                            onChange={(e) => handleUpdateBlock(block.id, { title: e.target.value })}
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:border-secondary"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500">區塊副標題</label>
                          <input 
                            type="text" 
                            value={block.subtitle}
                            onChange={(e) => handleUpdateBlock(block.id, { subtitle: e.target.value })}
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:border-secondary"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500 flex items-center justify-between">
                            區塊顏色設定
                            <span className="text-[10px] text-slate-400 font-normal">可自訂色碼或選擇預設</span>
                          </label>
                          <div className="space-y-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                            <div className="flex items-center gap-3">
                              <span className="text-xs text-slate-500 w-16">背景：</span>
                              <input
                                type="color"
                                value={block.bgColor?.startsWith('#') ? block.bgColor : '#ffffff'}
                                onChange={(e) => handleUpdateBlock(block.id, { bgColor: e.target.value })}
                                className="w-8 h-8 rounded cursor-pointer border-0 p-0 overflow-hidden"
                                title="自訂背景色"
                              />
                              <div className="h-4 w-px bg-slate-200 mx-1"></div>
                              <div className="flex gap-2">
                                 {(['white', 'slate', 'primary', 'ivory'] as const).map(c => (
                                  <button
                                    key={c}
                                    onClick={() => handleUpdateBlock(block.id, { bgColor: c })}
                                    className={cn(
                                      "w-6 h-6 rounded-full border-2 transition-all",
                                      c === 'white' ? "bg-white" : c === 'slate' ? "bg-slate-50" : c === 'primary' ? "bg-primary" : "bg-ivory",
                                      block.bgColor === c ? "border-secondary scale-110 shadow-md" : "border-transparent hover:border-slate-300"
                                    )}
                                    title={`預設: ${c}`}
                                  />
                                ))}
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-xs text-slate-500 w-16">文字：</span>
                              <input
                                type="color"
                                value={block.textColor?.startsWith('#') ? block.textColor : '#334155'}
                                onChange={(e) => handleUpdateBlock(block.id, { textColor: e.target.value })}
                                className="w-8 h-8 rounded cursor-pointer border-0 p-0 overflow-hidden"
                                title="自訂文字色"
                              />
                              <div className="h-4 w-px bg-slate-200 mx-1"></div>
                              <button
                                onClick={() => handleUpdateBlock(block.id, { textColor: undefined })}
                                className="text-xs px-2 py-1 bg-white border border-slate-200 rounded text-slate-500 hover:text-primary transition-colors"
                              >
                                清除(回歸預設)
                              </button>
                            </div>
                          </div>
                        </div>
                        
                        {['split', 'text'].includes(block.type) && (
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500">版面配置</label>
                            <div className="flex gap-2">
                              {(block.type === 'split' ? ['left', 'right'] : ['left', 'center', 'right']).map(l => (
                                <button
                                  key={l}
                                  onClick={() => handleUpdateBlock(block.id, { layout: l as any })}
                                  className={cn(
                                    "px-3 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all border",
                                    block.layout === l ? "bg-secondary text-white border-secondary" : "bg-white text-slate-500 border-slate-200 hover:border-secondary"
                                  )}
                                >
                                  {l === 'left' ? '靠左' : l === 'right' ? '靠右' : '置中'}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {['hero', 'banner', 'split', 'text', 'cta', 'faq', 'stats', 'gallery'].includes(block.type) && (
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500">內容文字</label>
                          <textarea 
                            value={block.content}
                            onChange={(e) => handleUpdateBlock(block.id, { content: e.target.value })}
                            rows={3}
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:border-secondary"
                          />
                        </div>
                      )}

                      {['hero', 'banner', 'split', 'image', 'gallery'].includes(block.type) && (
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500">圖片內容</label>
                          <div className="flex gap-2">
                            <input 
                              type="text" 
                              value={block.image}
                              onChange={(e) => handleUpdateBlock(block.id, { image: e.target.value })}
                              className="flex-grow px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:border-secondary"
                              placeholder="貼入圖片網址 https://..."
                            />
                            <div className="relative">
                              <input 
                                type="file" 
                                id={`upload-${block.id}`}
                                className="hidden" 
                                accept="image/*"
                                onChange={(e) => handleImageUpload(block.id, e)}
                                disabled={uploadingId === block.id}
                              />
                              <label 
                                htmlFor={`upload-${block.id}`}
                                className={cn(
                                  "flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:border-primary hover:text-primary cursor-pointer transition-all whitespace-nowrap",
                                  uploadingId === block.id && "opacity-50 cursor-not-allowed"
                                )}
                              >
                                {uploadingId === block.id ? (
                                  <div className="animate-spin w-3 h-3 border-2 border-primary border-t-transparent rounded-full" />
                                ) : (
                                  <Upload size={14} />
                                )}
                                雲端上傳
                              </label>
                            </div>
                          </div>
                        </div>
                      )}

                      {block.type === 'video' && (
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500">影片嵌入網址 (YouTube/Vimeo)</label>
                          <input 
                            type="text" 
                            value={block.videoUrl}
                            onChange={(e) => handleUpdateBlock(block.id, { videoUrl: e.target.value })}
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:border-secondary"
                            placeholder="https://www.youtube.com/embed/..."
                          />
                        </div>
                      )}

                      {['hero', 'banner', 'split', 'cta'].includes(block.type) && (
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500">按鈕文字</label>
                            <input 
                              type="text" 
                              value={block.buttonText}
                              onChange={(e) => handleUpdateBlock(block.id, { buttonText: e.target.value })}
                              className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:border-secondary"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500">按鈕連結</label>
                            <input 
                              type="text" 
                              value={block.buttonLink}
                              onChange={(e) => handleUpdateBlock(block.id, { buttonLink: e.target.value })}
                              className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:border-secondary"
                            />
                          </div>
                        </div>
                      )}

                      {/* List Items Editor */}
                      {['faq', 'stats', 'gallery', 'features', 'milestones', 'grid'].includes(block.type) && (
                        <div className="space-y-4 pt-4 border-t border-slate-100">
                          <div className="flex justify-between items-center">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">列表項目管理</label>
                            <button 
                              onClick={() => {
                                const newItems = [...(block.items || [])];
                                if (block.type === 'faq') newItems.push({ q: '新問題', a: '新回答' });
                                else if (block.type === 'stats') newItems.push({ label: '新標籤', value: '0' });
                                else if (block.type === 'gallery') newItems.push({ url: '', caption: '' });
                                else if (block.type === 'features') newItems.push({ title: '新特色', desc: '', icon: 'BookOpen' });
                                else if (block.type === 'milestones') newItems.push({ date: '2024/01', title: '新里程碑', desc: '' });
                                else if (block.type === 'grid') newItems.push({ title: '新項目', desc: '' });
                                handleUpdateBlock(block.id, { items: newItems });
                              }}
                              className="text-[10px] font-black text-secondary hover:text-secondary-light flex items-center gap-1"
                            >
                              <Plus size={12} /> 新增項目
                            </button>
                          </div>
                          <div className="space-y-3">
                            {block.items?.map((item, i) => (
                              <div key={i} className="flex gap-3 items-start bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                <div className="flex-grow space-y-3">
                                  {block.type === 'milestones' && (
                                    <>
                                      <input 
                                        type="text" 
                                        value={item.date}
                                        onChange={(e) => {
                                          const newItems = [...block.items!];
                                          newItems[i].date = e.target.value;
                                          handleUpdateBlock(block.id, { items: newItems });
                                        }}
                                        placeholder="日期 (如: 2024/01)"
                                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-secondary"
                                      />
                                      <input 
                                        type="text" 
                                        value={item.title}
                                        onChange={(e) => {
                                          const newItems = [...block.items!];
                                          newItems[i].title = e.target.value;
                                          handleUpdateBlock(block.id, { items: newItems });
                                        }}
                                        placeholder="標題"
                                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-secondary"
                                      />
                                      <textarea 
                                        value={item.desc}
                                        onChange={(e) => {
                                          const newItems = [...block.items!];
                                          newItems[i].desc = e.target.value;
                                          handleUpdateBlock(block.id, { items: newItems });
                                        }}
                                        placeholder="描述"
                                        rows={2}
                                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-secondary"
                                      />
                                    </>
                                  )}
                                  {block.type === 'faq' && (
                                    <>
                                      <input 
                                        type="text" 
                                        value={item.q}
                                        onChange={(e) => {
                                          const newItems = [...block.items!];
                                          newItems[i].q = e.target.value;
                                          handleUpdateBlock(block.id, { items: newItems });
                                        }}
                                        placeholder="問題"
                                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-secondary"
                                      />
                                      <textarea 
                                        value={item.a}
                                        onChange={(e) => {
                                          const newItems = [...block.items!];
                                          newItems[i].a = e.target.value;
                                          handleUpdateBlock(block.id, { items: newItems });
                                        }}
                                        placeholder="回答"
                                        rows={2}
                                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-secondary"
                                      />
                                    </>
                                  )}
                                  {block.type === 'stats' && (
                                    <div className="grid grid-cols-2 gap-2">
                                      <input 
                                        type="text" 
                                        value={item.label}
                                        onChange={(e) => {
                                          const newItems = [...block.items!];
                                          newItems[i].label = e.target.value;
                                          handleUpdateBlock(block.id, { items: newItems });
                                        }}
                                        placeholder="標籤"
                                        className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-secondary"
                                      />
                                      <input 
                                        type="text" 
                                        value={item.value}
                                        onChange={(e) => {
                                          const newItems = [...block.items!];
                                          newItems[i].value = e.target.value;
                                          handleUpdateBlock(block.id, { items: newItems });
                                        }}
                                        placeholder="數值"
                                        className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-secondary"
                                      />
                                    </div>
                                  )}
                                  {block.type === 'gallery' && (
                                    <div className="space-y-2">
                                      <input 
                                        type="text" 
                                        value={item.url}
                                        onChange={(e) => {
                                          const newItems = [...block.items!];
                                          newItems[i].url = e.target.value;
                                          handleUpdateBlock(block.id, { items: newItems });
                                        }}
                                        placeholder="圖片網址"
                                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-secondary"
                                      />
                                      <input 
                                        type="text" 
                                        value={item.caption}
                                        onChange={(e) => {
                                          const newItems = [...block.items!];
                                          newItems[i].caption = e.target.value;
                                          handleUpdateBlock(block.id, { items: newItems });
                                        }}
                                        placeholder="圖片說明"
                                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-secondary"
                                      />
                                    </div>
                                  )}
                                  {block.type === 'features' && (
                                    <div className="space-y-3">
                                      <div className="grid grid-cols-2 gap-2">
                                        <input 
                                          type="text" 
                                          value={item.title}
                                          onChange={(e) => {
                                            const newItems = [...block.items!];
                                            newItems[i].title = e.target.value;
                                            handleUpdateBlock(block.id, { items: newItems });
                                          }}
                                          placeholder="特色標題"
                                          className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-secondary"
                                        />
                                        <select
                                          value={item.icon || 'BookOpen'}
                                          onChange={(e) => {
                                            const newItems = [...block.items!];
                                            newItems[i].icon = e.target.value;
                                            handleUpdateBlock(block.id, { items: newItems });
                                          }}
                                          className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-secondary"
                                        >
                                          <option value="BookOpen">圖書圖示 (Book)</option>
                                          <option value="Award">獎章圖示 (Award)</option>
                                          <option value="UserPlus">用戶圖示 (User+)</option>
                                          <option value="ShieldCheck">盾牌圖示 (Shield)</option>
                                          <option value="Users">群體圖示 (Users)</option>
                                        </select>
                                      </div>
                                      <textarea 
                                        value={item.desc}
                                        onChange={(e) => {
                                          const newItems = [...block.items!];
                                          newItems[i].desc = e.target.value;
                                          handleUpdateBlock(block.id, { items: newItems });
                                        }}
                                        placeholder="特色描述"
                                        rows={2}
                                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-secondary"
                                      />
                                    </div>
                                  )}
                                  {block.type === 'grid' && (
                                    <div className="space-y-3">
                                      <input 
                                        type="text" 
                                        value={item.title}
                                        onChange={(e) => {
                                          const newItems = [...block.items!];
                                          newItems[i].title = e.target.value;
                                          handleUpdateBlock(block.id, { items: newItems });
                                        }}
                                        placeholder="網格標題"
                                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-secondary"
                                      />
                                      <textarea 
                                        value={item.desc}
                                        onChange={(e) => {
                                          const newItems = [...block.items!];
                                          newItems[i].desc = e.target.value;
                                          handleUpdateBlock(block.id, { items: newItems });
                                        }}
                                        placeholder="網格描述"
                                        rows={2}
                                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-secondary"
                                      />
                                    </div>
                                  )}
                                </div>
                                <button 
                                  onClick={() => {
                                    const newItems = block.items!.filter((_, idx) => idx !== i);
                                    handleUpdateBlock(block.id, { items: newItems });
                                  }}
                                  className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                    <div className="flex justify-center -my-2 relative z-10 opacity-0 hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => openBlockPicker(index + 1)}
                        className="w-10 h-10 bg-secondary text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
                        title="在此插入新區塊"
                      >
                        <Plus size={20} />
                      </button>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Preview Panel */}
        <div className={cn(
          "bg-slate-200 rounded-3xl overflow-hidden border-8 border-slate-800 shadow-2xl transition-all duration-500 relative",
          isPreviewMode ? "w-full" : "w-1/2"
        )}>
          {/* Device Toggle */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 flex bg-slate-900/80 backdrop-blur-md p-1 rounded-full border border-white/10">
            <button 
              onClick={() => setPreviewDevice('desktop')}
              className={cn("p-2 rounded-full transition-all", previewDevice === 'desktop' ? "bg-white text-primary" : "text-white/50 hover:text-white")}
            >
              <Monitor size={16} />
            </button>
            <button 
              onClick={() => setPreviewDevice('mobile')}
              className={cn("p-2 rounded-full transition-all", previewDevice === 'mobile' ? "bg-white text-primary" : "text-white/50 hover:text-white")}
            >
              <Smartphone size={16} />
            </button>
          </div>

          <div className={cn(
            "h-full overflow-y-auto bg-white transition-all duration-500 mx-auto",
            previewDevice === 'mobile' ? "max-w-[375px]" : "w-full"
          )}>
            {selectedPage && <PageRenderer page={selectedPage} />}
          </div>
        </div>
      </div>
    </div>
  );
}
