
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  GraduationCap, 
  Users, 
  HelpCircle, 
  LogOut, 
  ChevronRight, 
  Layout,
  Globe,
  Tag,
  Settings,
  ClipboardCheck,
  CreditCard,
  BarChart3,
  Mail,
  Search
} from 'lucide-react';
import { useAuth, Permission } from '../../hooks/useAuth';

interface MenuItem {
  name: string;
  icon: React.ReactNode;
  path: string;
  permission: Permission;
}

const menuItems: MenuItem[] = [
  { name: '儀表板', icon: <LayoutDashboard size={20} />, path: '/admin/dashboard', permission: 'loginAdmin' },
  { name: '萬用頁面編輯器', icon: <Layout size={20} />, path: '/admin/content', permission: 'manageContent' },
  { name: '自主分類管理', icon: <Tag size={20} />, path: '/admin/taxonomy', permission: 'manageTaxonomy' },
  { name: '最新消息管理', icon: <FileText size={20} />, path: '/admin/news', permission: 'manageNews' },
  { name: '課程管理', icon: <GraduationCap size={20} />, path: '/admin/courses', permission: 'manageCourses' },
  { name: '認證心理師管理', icon: <Users size={20} />, path: '/admin/members', permission: 'manageMembers' },
  { name: '入會申請審核', icon: <ClipboardCheck size={20} />, path: '/admin/applications', permission: 'manageApplications' },
  { name: '數據統計報表', icon: <BarChart3 size={20} />, path: '/admin/reports', permission: 'manageReports' },
  { name: '常見問題管理', icon: <HelpCircle size={20} />, path: '/admin/faq', permission: 'manageFAQ' },
  { name: '電子報名單管理', icon: <Mail size={20} />, path: '/admin/newsletters', permission: 'manageNewsletter' },
  { name: '系統操作日誌', icon: <ClipboardCheck size={20} />, path: '/admin/audit', permission: 'manageAudit' },
  { name: '帳號與權限管理', icon: <Users size={20} />, path: '/admin/users', permission: 'manageUsers' },
  { name: '系統核心設定', icon: <Settings size={20} />, path: '/admin/settings', permission: 'manageSettings' },
];

export function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { profile, hasPermission, loading, logout } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!loading && !hasPermission('loginAdmin')) {
      navigate('/admin/login');
    }
  }, [navigate, loading, hasPermission]);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const filteredMenuItems = menuItems
    .filter(item => hasPermission(item.permission))
    .filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="min-h-screen bg-ivory flex">
      {/* Sidebar */}
      <aside className="w-72 bg-deep border-r border-white/10 flex flex-col fixed h-full z-20 shadow-2xl">
        <div className="p-10 border-b border-white/10">
          <Link to="/admin/dashboard" className="flex flex-col">
            <span className="text-xl font-black text-white tracking-tight">學會管理後台</span>
            <span className="text-[10px] text-muted font-black uppercase tracking-widest mt-1">Admin Control Panel</span>
          </Link>
        </div>

        {/* Quick Search */}
        <div className="px-6 pt-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted/50" size={14} />
            <input 
              type="text"
              placeholder="快速搜尋功能..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black text-white placeholder:text-muted/30 outline-none focus:border-primary/50 transition-all uppercase tracking-widest"
            />
          </div>
        </div>

        <nav className="flex-grow p-6 space-y-2 overflow-y-auto">
          {filteredMenuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center justify-between p-4 rounded-2xl font-black transition-all uppercase tracking-widest text-[10px] ${
                location.pathname === item.path
                  ? 'bg-primary text-white shadow-lg shadow-primary/20'
                  : 'text-muted hover:bg-white/5 hover:text-accent'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`${location.pathname === item.path ? 'text-white' : 'text-accent'}`}>
                  {item.icon}
                </div>
                <span className="text-[11px]">{item.name}</span>
              </div>
              {location.pathname === item.path && <ChevronRight size={14} />}
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-4 text-red-400 font-black hover:bg-red-400/10 rounded-2xl transition-all uppercase tracking-widest text-[10px]"
          >
            <LogOut size={20} />
            <span>登出系統</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow ml-72 p-12">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
