import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, GraduationCap, Play, Clock, FileText, Download, ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import { dataService, Course, CourseModule, Taxonomy } from '../../lib/dataService';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useToastContext } from '../../context/ToastContext';
import { useRealtimeRefresh } from '../../hooks/useRealtimeRefresh';

type SortField = 'date' | 'category' | 'title' | 'status';
type SortDir = 'asc' | 'desc';

function toDateInput(date: string): string {
  return date.replace(/\//g, '-');
}

function fromDateInput(date: string): string {
  return date.replace(/-/g, '/');
}

function exportCSV(courses: Course[]) {
  const header = ['ID', '課程名稱', '分類', '日期', '狀態', '講師'];
  const rows = courses.map(c => [c.id, `"${c.title.replace(/"/g, '""')}"`, c.category, c.date, c.status, c.instructor]);
  const csv = [header, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `courses_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function ManageCourses() {
  const { hasPermission, loading } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToastContext();
  const [courses, setCourses] = useState<Course[]>([]);
  const [taxonomies, setTaxonomies] = useState<Taxonomy[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [currentItem, setCurrentItem] = useState<Course | null>(null);
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  useEffect(() => {
    if (!loading && !hasPermission('manageCourses')) {
      navigate('/admin/dashboard');
    }
  }, [hasPermission, loading, navigate]);

  const fetchData = async () => {
    try {
      const [coursesData, taxData] = await Promise.all([
        dataService.getCourses(),
        dataService.getTaxonomies()
      ]);
      setCourses(coursesData);
      setTaxonomies(taxData);
    } catch (err) {
      console.error('Failed to fetch course management data:', err);
    }
  };

  useEffect(() => { fetchData(); }, []);
  useRealtimeRefresh('courses', fetchData);

  const courseTaxonomy = taxonomies.find(t => t.type === 'course');

  const handleDelete = async (id: string) => {
    if (window.confirm('確定要刪除這門課程嗎？')) {
      try {
        const item = courses.find(c => c.id === id);
        await dataService.deleteCourse(id);
        await fetchData(); // Refresh
        addToast('success', '課程已成功刪除');
        await dataService.logActivity(
          `刪除課程: ${item?.title || id}`, 
          'Courses', 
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
        await dataService.saveCourse(itemToSave);
        await fetchData(); // Refresh
        setIsEditing(false);
        setCurrentItem(null);
        addToast('success', isNew ? '新課程已成功建立' : '課程資訊已成功更新');
        await dataService.logActivity(
          `${isNew ? '建立' : '更新'}課程: ${itemToSave.title}`, 
          'Courses', 
          'success' 
        );
      } catch (err) {
        addToast('error', '儲存失敗，請再試一次');
      }
    }
  };

  const addModule = () => {
    if (!currentItem) return;
    const newModule: CourseModule = { id: Date.now().toString(), title: '新章節', duration: '00:00' };
    setCurrentItem({ ...currentItem, modules: [...(currentItem.modules || []), newModule] });
  };

  const updateModule = (moduleId: string, field: keyof CourseModule, value: string) => {
    if (!currentItem?.modules) return;
    setCurrentItem({ ...currentItem, modules: currentItem.modules.map(m => m.id === moduleId ? { ...m, [field]: value } : m) });
  };

  const deleteModule = (moduleId: string) => {
    if (!currentItem?.modules) return;
    setCurrentItem({ ...currentItem, modules: currentItem.modules.filter(m => m.id !== moduleId) });
  };

  function handleSort(field: SortField) {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  }

  function SortIcon({ field }: { field: SortField }) {
    if (sortField !== field) return <ChevronsUpDown size={12} className="opacity-40" />;
    return sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />;
  }

  const filteredCourses = courses.filter(c =>
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedCourses = [...filteredCourses].sort((a, b) => {
    let cmp = 0;
    if (sortField === 'date') cmp = a.date.localeCompare(b.date);
    else if (sortField === 'category') cmp = a.category.localeCompare(b.category);
    else if (sortField === 'status') cmp = a.status.localeCompare(b.status);
    else cmp = a.title.localeCompare(b.title, 'zh-TW');
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const defaultCategory = courseTaxonomy?.options[0]?.label || '認證課程';

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-deep tracking-tight mb-2">課程培訓管理</h1>
          <p className="text-muted font-medium">管理學會開設的所有認證課程、工作坊與專業講座。</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => exportCSV(courses)}
            className="flex items-center gap-2 px-6 py-4 bg-white border border-border text-muted font-black rounded-2xl hover:bg-secondary transition-all text-xs uppercase tracking-widest shadow-sm"
          >
            <Download size={16} /> 匯出 CSV
          </button>
          <button
            onClick={() => {
              setCurrentItem({ id: '', title: '', category: defaultCategory, date: new Date().toISOString().slice(0, 10), location: '', instructor: '', price: '', image: '', status: '報名中', description: '', modules: [] });
              setIsEditing(true);
            }}
            className="flex items-center gap-2 px-8 py-4 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 uppercase tracking-widest text-xs"
          >
            <Plus size={20} /> 新增課程
          </button>
        </div>
      </header>

      <div className="relative">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-muted" size={20} />
        <input
          type="text"
          placeholder="搜尋課程名稱、分類或講師..."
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
                <button onClick={() => handleSort('category')} className="flex items-center gap-1 text-[10px] font-black text-muted uppercase tracking-widest hover:text-primary transition-colors">
                  分類 <SortIcon field="category" />
                </button>
              </th>
              <th className="px-10 py-6">
                <button onClick={() => handleSort('title')} className="flex items-center gap-1 text-[10px] font-black text-muted uppercase tracking-widest hover:text-primary transition-colors">
                  課程名稱 <SortIcon field="title" />
                </button>
              </th>
              <th className="px-10 py-6">
                <button onClick={() => handleSort('date')} className="flex items-center gap-1 text-[10px] font-black text-muted uppercase tracking-widest hover:text-primary transition-colors">
                  日期 <SortIcon field="date" />
                </button>
              </th>
              <th className="px-10 py-6">
                <button onClick={() => handleSort('status')} className="flex items-center gap-1 text-[10px] font-black text-muted uppercase tracking-widest hover:text-primary transition-colors">
                  狀態 <SortIcon field="status" />
                </button>
              </th>
              <th className="px-10 py-6 text-[10px] font-black text-muted uppercase tracking-widest text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sortedCourses.map((item) => (
              <tr key={item.id} className="hover:bg-secondary/30 transition-colors group">
                <td className="px-10 py-6">
                  <span className="px-3 py-1.5 bg-accent/10 text-accent text-[10px] font-black rounded-lg uppercase tracking-widest border border-accent/10">
                    {item.category}
                  </span>
                </td>
                <td className="px-10 py-6 font-black text-deep tracking-tight">{item.title}</td>
                <td className="px-10 py-6 text-sm text-muted font-medium">{item.date}</td>
                <td className="px-10 py-6">
                  <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${item.status === '報名中' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-secondary text-muted border border-border'}`}>
                    {item.status}
                  </span>
                </td>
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
        {sortedCourses.length === 0 && (
          <div className="p-20 text-center">
            <GraduationCap size={40} className="text-border mx-auto mb-4" />
            <p className="text-muted font-black text-sm uppercase tracking-widest">
              {searchTerm ? '找不到符合條件的課程' : '尚未新增任何課程'}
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
          <div className="max-w-5xl w-full bg-white rounded-[4rem] shadow-2xl p-12 overflow-y-auto max-h-[90vh] border border-border">
            <h2 className="text-2xl font-black text-deep mb-10 tracking-tight">{currentItem.id ? '編輯課程' : '新增課程'}</h2>
            <form onSubmit={handleSave} className="space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">分類</label>
                      <select
                        value={currentItem.category}
                        onChange={(e) => setCurrentItem({ ...currentItem, category: e.target.value })}
                        className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content appearance-none"
                      >
                        {courseTaxonomy?.options.map(opt => (
                          <option key={opt.id} value={opt.label}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">狀態</label>
                      <select
                        value={currentItem.status}
                        onChange={(e) => setCurrentItem({ ...currentItem, status: e.target.value })}
                        className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content appearance-none"
                      >
                        <option>報名中</option>
                        <option>已額滿</option>
                        <option>已結束</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">課程名稱</label>
                    <input
                      type="text"
                      value={currentItem.title}
                      onChange={(e) => setCurrentItem({ ...currentItem, title: e.target.value })}
                      className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-black text-deep tracking-tight"
                      required
                    />
                  </div>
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
                      <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">地點</label>
                      <input
                        type="text"
                        value={currentItem.location}
                        onChange={(e) => setCurrentItem({ ...currentItem, location: e.target.value })}
                        className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">講師</label>
                      <input
                        type="text"
                        value={currentItem.instructor}
                        onChange={(e) => setCurrentItem({ ...currentItem, instructor: e.target.value })}
                        className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">價格</label>
                      <input
                        type="text"
                        value={currentItem.price}
                        onChange={(e) => setCurrentItem({ ...currentItem, price: e.target.value })}
                        className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">課程簡介</label>
                    <textarea
                      value={currentItem.description}
                      onChange={(e) => setCurrentItem({ ...currentItem, description: e.target.value })}
                      className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all h-32 font-medium text-content leading-relaxed"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">課程封面</label>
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
                </div>

                <div className="space-y-8">
                  <div className="flex justify-between items-center ml-2">
                    <label className="text-[10px] font-black text-muted uppercase tracking-widest">線上課程章節 (選填)</label>
                    <button
                      type="button"
                      onClick={addModule}
                      className="flex items-center gap-2 px-6 py-3 bg-accent text-white text-[10px] font-black rounded-xl hover:bg-accent/90 transition-all uppercase tracking-widest shadow-lg shadow-accent/20"
                    >
                      <Plus size={14} /> 新增章節
                    </button>
                  </div>
                  <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
                    {currentItem.modules?.map((module, index) => (
                      <div key={module.id} className="bg-secondary p-8 rounded-[2.5rem] border border-border space-y-6 relative group shadow-sm">
                        <button
                          type="button"
                          onClick={() => deleteModule(module.id)}
                          className="absolute top-6 right-6 text-muted hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-2 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 size={16} />
                        </button>
                        <div className="flex items-center gap-4 mb-2">
                          <span className="w-8 h-8 bg-primary text-white text-[10px] font-black rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                            {index + 1}
                          </span>
                          <input
                            type="text"
                            value={module.title}
                            onChange={(e) => updateModule(module.id, 'title', e.target.value)}
                            className="flex-grow bg-transparent border-none font-black text-deep tracking-tight focus:ring-0 p-0 text-lg"
                            placeholder="章節標題"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-border shadow-sm">
                            <Play size={16} className="text-muted" />
                            <input
                              type="text"
                              value={module.videoUrl || ''}
                              onChange={(e) => updateModule(module.id, 'videoUrl', e.target.value)}
                              className="flex-grow text-[10px] font-black bg-transparent border-none focus:ring-0 p-0 uppercase tracking-widest text-content"
                              placeholder="影片網址"
                            />
                          </div>
                          <div className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-border shadow-sm">
                            <Clock size={16} className="text-muted" />
                            <input
                              type="text"
                              value={module.duration || ''}
                              onChange={(e) => updateModule(module.id, 'duration', e.target.value)}
                              className="flex-grow text-[10px] font-black bg-transparent border-none focus:ring-0 p-0 uppercase tracking-widest text-content"
                              placeholder="時長 (如 15:00)"
                            />
                          </div>
                        </div>
                        <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-border shadow-sm">
                          <FileText size={16} className="text-muted mt-1" />
                          <textarea
                            value={module.content || ''}
                            onChange={(e) => updateModule(module.id, 'content', e.target.value)}
                            className="flex-grow text-xs font-medium bg-transparent border-none focus:ring-0 p-0 h-24 resize-none leading-relaxed text-content"
                            placeholder="章節內容說明..."
                          />
                        </div>
                      </div>
                    ))}
                    {(!currentItem.modules || currentItem.modules.length === 0) && (
                      <div className="text-center py-20 bg-secondary rounded-[3rem] border-2 border-dashed border-border flex flex-col items-center justify-center space-y-4">
                        <GraduationCap size={48} className="text-border" />
                        <p className="text-muted font-black text-[10px] uppercase tracking-widest">尚未新增任何章節</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-6 pt-10 border-t border-border">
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
                  儲存課程資訊
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
