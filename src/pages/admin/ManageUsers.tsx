import { useState, useEffect } from 'react';
import { Shield, Search, UserCheck, ShieldAlert, Edit, Save, X, MoreVertical } from 'lucide-react';
import { dataService } from '../../lib/dataService';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useToastContext } from '../../context/ToastContext';

interface Profile {
  id: string;
  email: string;
  display_name: string;
  role: string;
  membership_status: string;
}

const AUTHORIZED_ROLES = [
  { value: 'admin', label: '總管理員 (Admin)', color: 'text-red-600 bg-red-50 ring-red-500/10' },
  { value: 'editor', label: '內容專員 (Editor)', color: 'text-blue-600 bg-blue-50 ring-blue-500/10' },
  { value: 'staff', label: '學會專員 (Staff)', color: 'text-orange-600 bg-orange-50 ring-orange-500/10' },
  { value: 'instructor', label: '課程講師 (Instructor)', color: 'text-purple-600 bg-purple-50 ring-purple-500/10' },
  { value: 'professional', label: '專業會員 (Professional)', color: 'text-teal-600 bg-teal-50 ring-teal-500/10' },
  { value: 'member', label: '一般會員 (Member)', color: 'text-green-600 bg-green-50 ring-green-500/10' },
  { value: 'guest', label: '訪客/未認證 (Guest)', color: 'text-slate-600 bg-slate-50 ring-slate-500/10' }
];

export function ManageUsers() {
  const { hasPermission, refreshProfile, user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToastContext();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempRole, setTempRole] = useState<string>('');

  useEffect(() => {
    // Only 'manageSystemSettings' permission (Super Admin) should access this
    if (!authLoading && !hasPermission('manageUsers')) {
      navigate('/admin/dashboard');
      return;
    }
    if (!authLoading) fetchProfiles();
  }, [authLoading, hasPermission, navigate]);

  const fetchProfiles = async () => {
    setLoading(true);
    const data = await dataService.getAllProfiles();
    setProfiles(data);
    setLoading(false);
  };

  const handleEditRole = (profile: Profile) => {
    setEditingId(profile.id);
    setTempRole(profile.role);
  };

  const handleSaveRole = async (id: string) => {
    if (tempRole) {
      try {
        await dataService.updateUserRole(id, tempRole);
        await dataService.logActivity({
          action: `更新使用者身分`,
          module: '權限設定',
          status: 'success'
        }).catch(() => {});
        
        setEditingId(null);
        await fetchProfiles();
        if (id === user?.id) await refreshProfile();
        addToast('success', '使用者權限已更新');
      } catch (err) {
        addToast('error', '權限更新失敗，請確認資料庫 RLS/管理員權限設定');
      }
    }
  };

  const filteredProfiles = profiles.filter(p => 
    (p.email || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
    (p.display_name || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 lg:p-12 max-w-7xl mx-auto space-y-12 animate-fade-in pb-32">
      {/* Header Info Box */}
      <div className="bg-gradient-to-br from-primary to-primary-dark rounded-[2.5rem] p-10 lg:p-14 text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-sm font-bold tracking-widest text-white/90 mb-6 uppercase border border-white/20">
            <Shield size={16} /> 帳號與權限安全中心
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight tracking-tight">管理員權限指派</h1>
          <p className="text-white/80 text-lg leading-relaxed font-medium">
            基於最高安全指導原則，您無法於後台憑空建立新帳號。請等待學會專員於前台完成一般註冊後，再從此處將其身分「升級」為對應的管理員層級。
          </p>
        </div>
        <div className="relative z-10 p-6 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 flex flex-col items-center justify-center text-center w-full md:w-auto min-w-[200px]">
          <UserCheck size={40} className="mb-3 text-white/90" />
          <div className="text-3xl font-black">{profiles.filter(p => ['admin', 'editor', 'staff'].includes(p.role)).length}</div>
          <div className="text-sm font-medium text-white/80 mt-1">目前後台管理員數</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/20 overflow-hidden">
        {/* Search & Toolbar */}
        <div className="p-6 md:p-8 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="搜尋姓名或電子信箱..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm outline-none focus:ring-2 focus:ring-secondary/20 transition-all font-medium"
            />
          </div>
        </div>

        {/* User Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest whitespace-nowrap">使用者名稱</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest whitespace-nowrap">Email</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest whitespace-nowrap">此帳號身分組</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest whitespace-nowrap text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-slate-400"><div className="animate-spin w-8 h-8 mx-auto border-2 border-primary border-t-transparent rounded-full" /></td>
                </tr>
              ) : filteredProfiles.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-slate-400 font-medium">找不到符合的使用者</td>
                </tr>
              ) : (
                filteredProfiles.map((profile) => {
                  const roleDef = AUTHORIZED_ROLES.find(r => r.value === profile.role) || AUTHORIZED_ROLES[4];
                  const isEditing = editingId === profile.id;

                  return (
                    <tr key={profile.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-5 font-bold text-primary">{profile.display_name || '未設定'}</td>
                      <td className="px-8 py-5 text-slate-500 text-sm font-medium">{profile.email}</td>
                      <td className="px-8 py-5">
                        {isEditing ? (
                          <select 
                            value={tempRole}
                            onChange={(e) => setTempRole(e.target.value)}
                            className="w-full max-w-[200px] px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-primary outline-none focus:border-secondary"
                          >
                            {AUTHORIZED_ROLES.map(role => (
                              <option key={role.value} value={role.value}>{role.label}</option>
                            ))}
                          </select>
                        ) : (
                          <span className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-black ring-1 ring-inset ${roleDef.color}`}>
                            {roleDef.label}
                          </span>
                        )}
                      </td>
                      <td className="px-8 py-5 text-right">
                        {isEditing ? (
                          <div className="flex items-center justify-end gap-2">
                            <button 
                              onClick={() => setEditingId(null)}
                              className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
                              title="取消"
                            >
                              <X size={18} />
                            </button>
                            <button 
                              onClick={() => handleSaveRole(profile.id)}
                              className="p-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors shadow-md"
                              title="儲存設定"
                            >
                              <Save size={18} />
                            </button>
                          </div>
                        ) : (
                          <button 
                            onClick={() => handleEditRole(profile)}
                            className="font-bold text-secondary text-sm hover:underline"
                          >
                            修改權限
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
