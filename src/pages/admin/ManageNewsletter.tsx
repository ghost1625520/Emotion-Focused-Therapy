import { useState, useEffect } from 'react';
import { Mail, Search, Download, Trash2, UserPlus, X, ToggleLeft, ToggleRight } from 'lucide-react';
import { cn } from '../../lib/utils';
import { dataService, Subscriber } from '../../lib/dataService';
import { useToastContext } from '../../context/ToastContext';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

function downloadCSV(subscribers: Subscriber[]) {
  const header = ['Email', '加入日期', '狀態'];
  const rows = subscribers.map(s => [
    s.email,
    s.joinedAt,
    s.status === 'active' ? '訂閱中' : '已取消',
  ]);
  const csv = [header, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `newsletter_subscribers_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ManageNewsletter() {
  const { addToast } = useToastContext();
  const { hasPermission, loading } = useAuth();
  const navigate = useNavigate();
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [addError, setAddError] = useState('');

  useEffect(() => {
    if (!loading && !hasPermission('manageNewsletter')) {
      navigate('/admin/dashboard');
    }
  }, [hasPermission, loading, navigate]);

  const fetchData = async () => {
    try {
      const data = await dataService.getSubscribersList();
      setSubscribers(data);
    } catch (err) {
      console.error('Failed to fetch subscribers:', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredSubscribers = subscribers.filter(s =>
    s.email && s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeCount = subscribers.filter(s => s.status === 'active').length;

  const deleteSubscriber = async (id: string) => {
    if (confirm('確定要移除此訂閱者嗎？')) {
      try {
        await dataService.deleteSubscriber(id);
        await fetchData();
        addToast('success', '訂閱者已成功移除');
        await dataService.logActivity({ action: `移除訂閱者: ${id}`, module: 'Newsletter' });
      } catch (err) {
        addToast('error', '移除失敗');
      }
    }
  };

  const toggleStatus = async (id: string) => {
    const sub = subscribers.find(s => s.id === id);
    if (sub) {
      try {
        const updated = { ...sub, status: sub.status === 'active' ? 'unsubscribed' : ('active' as any) };
        await dataService.saveSubscriber(updated);
        await fetchData();
        addToast('success', `訂閱狀態已更新: ${updated.status === 'active' ? '已訂閱' : '已取消'}`);
        await dataService.logActivity({ action: `更新訂閱狀態: ${sub.email}`, module: 'Newsletter' });
      } catch (err) {
        addToast('error', '更新失敗');
      }
    }
  };

  const handleAddSubscriber = async () => {
    if (!newEmail.trim()) {
      setAddError('請輸入電子郵件');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newEmail.trim())) {
      setAddError('請輸入有效的電子郵件格式');
      return;
    }
    if (subscribers.some(s => s.email === newEmail.trim())) {
      setAddError('此電子郵件已在名單中');
      return;
    }
    
    try {
      const newSub: Subscriber = {
        id: Date.now().toString(),
        email: newEmail.trim(),
        joinedAt: new Date().toISOString().slice(0, 10),
        status: 'active'
      };
      
      await dataService.saveSubscriber(newSub);
      await fetchData();
      setNewEmail('');
      setAddError('');
      setShowAddModal(false);
      addToast('success', '已成功新增訂閱者');
      await dataService.logActivity({ action: `手動新增訂閱者: ${newSub.email}`, module: 'Newsletter' });
    } catch (err) {
      setAddError('新增失敗，請再試一次');
    }
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Mail className="text-primary" size={20} />
            <span className="text-[10px] font-black text-muted uppercase tracking-widest">Newsletter System</span>
          </div>
          <h1 className="text-3xl font-black text-deep tracking-tight">電子報名單管理</h1>
          <p className="text-muted font-medium">
            查看並管理所有訂閱者。共 <span className="font-black text-primary">{subscribers.length}</span> 位訂閱者，
            <span className="font-black text-green-600"> {activeCount}</span> 位訂閱中。
          </p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => downloadCSV(subscribers)}
            className="px-6 py-3 bg-white border border-border rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:bg-slate-50 transition-all"
          >
            <Download size={14} /> 匯出 CSV
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-primary text-white rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
          >
            <UserPlus size={14} /> 手動新增
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-[3rem] border border-border shadow-xl overflow-hidden">
        <div className="p-8 border-b border-border bg-slate-50/50">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
            <input
              type="text"
              placeholder="搜尋電子郵件..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-border rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-ivory border-b border-border text-left">
                <th className="px-8 py-5 text-[10px] font-black text-muted uppercase tracking-widest">訂閱者郵件</th>
                <th className="px-8 py-5 text-[10px] font-black text-muted uppercase tracking-widest">加入日期</th>
                <th className="px-8 py-5 text-[10px] font-black text-muted uppercase tracking-widest">狀態</th>
                <th className="px-8 py-5 text-[10px] font-black text-muted uppercase tracking-widest text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSubscribers.map((sub) => (
                <tr key={sub.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <span className="font-bold text-deep">{sub.email}</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-sm text-muted font-medium">{sub.joinedAt}</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                      sub.status === 'active' ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"
                    )}>
                      {sub.status === 'active' ? '訂閱中' : '已取消'}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => toggleStatus(sub.id)}
                        title={sub.status === 'active' ? '取消訂閱' : '重新啟用'}
                        className={cn(
                          "p-2 rounded-lg transition-colors border border-transparent hover:border-border shadow-sm",
                          sub.status === 'active'
                            ? "hover:bg-white text-green-500 hover:text-muted"
                            : "hover:bg-white text-slate-300 hover:text-green-500"
                        )}
                      >
                        {sub.status === 'active' ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
                      </button>
                      <button
                        onClick={() => deleteSubscriber(sub.id)}
                        className="p-2 hover:bg-white rounded-lg text-muted hover:text-red-500 transition-colors border border-transparent hover:border-border shadow-sm"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredSubscribers.length === 0 && (
            <div className="p-20 text-center">
              <p className="text-muted font-medium">找不到匹配的訂閱者。</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Subscriber Modal */}
      {showAddModal && (
        <>
          <div
            className="fixed inset-0 bg-deep/60 backdrop-blur-sm z-50"
            onClick={() => { setShowAddModal(false); setNewEmail(''); setAddError(''); }}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <div
              className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-md p-10 pointer-events-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-black text-deep tracking-tight">手動新增訂閱者</h3>
                <button
                  onClick={() => { setShowAddModal(false); setNewEmail(''); setAddError(''); }}
                  className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-muted hover:bg-border transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black text-muted uppercase tracking-widest block">電子郵件地址</label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => { setNewEmail(e.target.value); setAddError(''); }}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddSubscriber()}
                  placeholder="example@email.com"
                  className="w-full px-6 py-4 bg-secondary/50 border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-deep"
                  autoFocus
                />
                {addError && (
                  <p className="text-xs font-bold text-red-500">{addError}</p>
                )}
              </div>
              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => { setShowAddModal(false); setNewEmail(''); setAddError(''); }}
                  className="flex-1 py-4 bg-secondary text-muted font-black rounded-2xl hover:bg-border transition-all text-xs uppercase tracking-widest"
                >
                  取消
                </button>
                <button
                  onClick={handleAddSubscriber}
                  className="flex-1 py-4 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark transition-all text-xs uppercase tracking-widest shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                >
                  <UserPlus size={14} /> 新增
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
