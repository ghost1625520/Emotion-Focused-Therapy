import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, Users, Download, ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import { dataService, Member } from '../../lib/dataService';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useToastContext } from '../../context/ToastContext';
import { useRealtimeRefresh } from '../../hooks/useRealtimeRefresh';

type SortField = 'name' | 'category' | 'location' | 'status';
type SortDir = 'asc' | 'desc';

function exportCSV(members: Member[]) {
  const header = ['ID', '姓名', '類別', '地區', '認證狀態', '專長'];
  const rows = members.map(m => [
    m.id,
    m.name,
    m.title,
    m.location,
    m.status,
    `"${(m.specialty || '').replace(/"/g, '""')}"`,
  ]);
  const csv = [header, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `members_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function ManageMembers() {
  const { hasPermission, loading } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToastContext();
  const [members, setMembers] = useState<Member[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [currentItem, setCurrentItem] = useState<Member | null>(null);
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDir, setSortDir] = useState<SortDir>('asc');

  useEffect(() => {
    if (!loading && !hasPermission('manageMembers')) {
      navigate('/admin/dashboard');
    }
  }, [hasPermission, loading, navigate]);

  const fetchData = async () => {
    try {
      const data = await dataService.getMembers();
      setMembers(data);
    } catch (err) {
      console.error('Failed to fetch members:', err);
    }
  };

  useEffect(() => { fetchData(); }, []);
  useRealtimeRefresh('members', fetchData);

  const handleDelete = async (id: string) => {
    if (window.confirm('確定要刪除這位心理師嗎？')) {
      try {
        const item = members.find(m => m.id === id);
        await dataService.deleteMember(id);
        await fetchData(); // Refresh
        addToast('success', '心理師資料已成功刪除');
        await dataService.logActivity(
          `刪除心理師: ${item?.name || id}`, 
          'Members', 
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
        await dataService.saveMember(currentItem);
        await fetchData(); // Refresh
        setIsEditing(false);
        setCurrentItem(null);
        addToast('success', isNew ? '新心理師已成功新增' : '心理師資料已成功更新');
        await dataService.logActivity(
          `${isNew ? '新增' : '更新'}心理師: ${currentItem.name}`, 
          'Members', 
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

  const filteredMembers = members.filter(m =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedMembers = [...filteredMembers].sort((a, b) => {
    let cmp = 0;
    if (sortField === 'name') cmp = a.name.localeCompare(b.name, 'zh-TW');
    else if (sortField === 'category') cmp = a.category.localeCompare(b.category);
    else if (sortField === 'location') cmp = a.location.localeCompare(b.location, 'zh-TW');
    else cmp = a.status.localeCompare(b.status, 'zh-TW');
    return sortDir === 'asc' ? cmp : -cmp;
  });

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-deep tracking-tight mb-2">認證心理師管理</h1>
          <p className="text-muted font-medium">管理學會認證心理師名錄，包含個人簡介、專長與認證狀態。</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => exportCSV(members)}
            className="flex items-center gap-2 px-6 py-4 bg-white border border-border text-muted font-black rounded-2xl hover:bg-secondary transition-all text-xs uppercase tracking-widest shadow-sm"
          >
            <Download size={16} /> 匯出 CSV
          </button>
          <button
            onClick={() => {
              setCurrentItem({ id: '', name: '', category: 'therapist', title: '國際認證 EFT 治療師', location: '', specialty: '', image: '', experience: '', fee: '', status: '2024 年度認證會員', licenseNumber: '', institution: '' });
              setIsEditing(true);
            }}
            className="flex items-center gap-2 px-8 py-4 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 uppercase tracking-widest text-xs"
          >
            <Plus size={20} /> 新增心理師
          </button>
        </div>
      </header>

      <div className="relative">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-muted" size={20} />
        <input
          type="text"
          placeholder="搜尋姓名、地區、專長或執業機構..."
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
                <button onClick={() => handleSort('name')} className="flex items-center gap-1 text-[10px] font-black text-muted uppercase tracking-widest hover:text-primary transition-colors">
                  姓名 <SortIcon field="name" />
                </button>
              </th>
              <th className="px-10 py-6">
                <button onClick={() => handleSort('category')} className="flex items-center gap-1 text-[10px] font-black text-muted uppercase tracking-widest hover:text-primary transition-colors">
                  類別 <SortIcon field="category" />
                </button>
              </th>
              <th className="px-10 py-6">
                <button onClick={() => handleSort('location')} className="flex items-center gap-1 text-[10px] font-black text-muted uppercase tracking-widest hover:text-primary transition-colors">
                  地區 <SortIcon field="location" />
                </button>
              </th>
              <th className="px-10 py-6">
                <button onClick={() => handleSort('status')} className="flex items-center gap-1 text-[10px] font-black text-muted uppercase tracking-widest hover:text-primary transition-colors">
                  認證狀態 <SortIcon field="status" />
                </button>
              </th>
              <th className="px-10 py-6 text-[10px] font-black text-muted uppercase tracking-widest text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sortedMembers.map((item) => (
              <tr key={item.id} className="hover:bg-secondary/30 transition-colors group">
                <td className="px-10 py-6 font-black text-deep tracking-tight">{item.name}</td>
                <td className="px-10 py-6">
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-deep tracking-tight">{item.title}</span>
                    {item.category === 'level_a' && item.institution && (
                      <span className="text-[10px] font-black text-muted uppercase tracking-widest mt-1">{item.institution}</span>
                    )}
                  </div>
                </td>
                <td className="px-10 py-6 text-sm text-muted font-medium">{item.location}</td>
                <td className="px-10 py-6">
                  <span className={`px-3 py-1.5 text-[10px] font-black rounded-lg uppercase tracking-widest border ${item.category === 'level_a' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-green-50 text-green-600 border-green-100'}`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-10 py-6">
                  <div className="flex justify-end gap-3">
                    <button
                      onClick={() => { setCurrentItem(item); setIsEditing(true); }}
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
        {sortedMembers.length === 0 && (
          <div className="p-20 text-center">
            <Users size={40} className="text-border mx-auto mb-4" />
            <p className="text-muted font-black text-sm uppercase tracking-widest">
              {searchTerm ? '找不到符合條件的心理師' : '尚未新增任何心理師'}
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
            <h2 className="text-2xl font-black text-deep mb-10 tracking-tight">{currentItem.id ? '編輯心理師' : '新增心理師'}</h2>
            <form onSubmit={handleSave} className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">姓名</label>
                  <input
                    type="text"
                    value={currentItem.name}
                    onChange={(e) => setCurrentItem({ ...currentItem, name: e.target.value })}
                    className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-black text-deep tracking-tight"
                    required
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">認證類別</label>
                  <select
                    value={currentItem.category}
                    onChange={(e) => {
                      const cat = e.target.value as Member['category'];
                      let title = currentItem.title;
                      if (cat === 'trainer') title = '國際認證 EFT 培訓師';
                      if (cat === 'supervisor') title = '國際認證 EFT 督導';
                      if (cat === 'therapist') title = '國際認證 EFT 治療師';
                      if (cat === 'level_a') title = 'LEVEL A 完訓認證';
                      setCurrentItem({ ...currentItem, category: cat, title });
                    }}
                    className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content appearance-none"
                  >
                    <option value="therapist">國際認證 EFT 治療師</option>
                    <option value="supervisor">國際認證 EFT 督導</option>
                    <option value="trainer">國際認證 EFT 培訓師</option>
                    <option value="level_a">LEVEL A 完訓認證</option>
                  </select>
                </div>
              </div>

              {currentItem.category === 'level_a' && (
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">執業機構</label>
                    <input
                      type="text"
                      value={currentItem.institution || ''}
                      onChange={(e) => setCurrentItem({ ...currentItem, institution: e.target.value })}
                      className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content"
                      placeholder="如：某某心理諮商所"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">證照號碼</label>
                    <input
                      type="text"
                      value={currentItem.licenseNumber || ''}
                      onChange={(e) => setCurrentItem({ ...currentItem, licenseNumber: e.target.value })}
                      className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content"
                      placeholder="如：諮心字第 000000 號"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">地區</label>
                  <input
                    type="text"
                    value={currentItem.location}
                    onChange={(e) => setCurrentItem({ ...currentItem, location: e.target.value })}
                    className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content"
                    placeholder="如：台北市 大安區"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">臨床經驗</label>
                  <input
                    type="text"
                    value={currentItem.experience}
                    onChange={(e) => setCurrentItem({ ...currentItem, experience: e.target.value })}
                    className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content"
                    placeholder="如：10年臨床經驗"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">專業專長</label>
                <input
                  type="text"
                  value={currentItem.specialty}
                  onChange={(e) => setCurrentItem({ ...currentItem, specialty: e.target.value })}
                  className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content"
                  placeholder="多個專長請以頓號分隔"
                />
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">收費參考</label>
                  <input
                    type="text"
                    value={currentItem.fee}
                    onChange={(e) => setCurrentItem({ ...currentItem, fee: e.target.value })}
                    className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content"
                    placeholder="如：NT$ 2,500 - 3,500 / 節"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">認證狀態</label>
                  <input
                    type="text"
                    value={currentItem.status}
                    onChange={(e) => setCurrentItem({ ...currentItem, status: e.target.value })}
                    className="w-full p-5 bg-secondary border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content"
                  />
                </div>
              </div>
              {currentItem.category !== 'level_a' && (
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest block ml-2">照片</label>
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
                        上傳照片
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
                      <div className="w-28 h-28 rounded-[2rem] overflow-hidden border border-border bg-secondary shadow-inner">
                        <img src={currentItem.image} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    )}
                  </div>
                </div>
              )}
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
                  儲存心理師資料
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
