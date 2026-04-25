import { useState, useEffect, useCallback } from 'react';
import { Users, BookOpen, Bell, ArrowRight, TrendingUp, Mail, Activity, Eye, Zap, Layout, FileCheck, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { dataService } from '../../lib/dataService';
import { useAuth } from '../../hooks/useAuth';
import { useRealtimeRefresh } from '../../hooks/useRealtimeRefresh';

interface ActivityEntry {
  action: string;
  user: string;
  status: string;
  day: number;
  month: string;
}

async function getSubscriberCount(): Promise<number> {
  const subscribers = await dataService.getSubscribers();
  return subscribers.length;
}

function getTrafficCount(date: Date): number {
  // Deterministic random based on date for demo consistency
  const seed = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  const rand = (seed * 9301 + 49297) % 233280;
  return 850 + (rand % 400); 
}

function getPerformanceIndex(): string {
  const rand = Math.random();
  return (99.6 + rand * 0.3).toFixed(1) + '%';
}

export function AdminDashboard() {
  const { profile } = useAuth();
  const today = new Date();
  const [performance, setPerformance] = useState('99.9%');
  const [stats, setStats] = useState({
    news: 0,
    courses: 0,
    members: 0,
    faqs: 0,
    subscribers: 0,
    traffic: 0
  });
  const [recentActivities, setRecentActivities] = useState<ActivityEntry[]>([]);

  const fetchData = useCallback(async () => {
    try {
      const [news, courses, members, faqs, subscribers] = await Promise.all([
        dataService.getNews(),
        dataService.getCourses(),
        dataService.getMembers(),
        dataService.getFAQs(),
        dataService.getSubscribers()
      ]);

      setStats({
        news: news.length,
        courses: courses.length,
        members: members.length,
        faqs: faqs.length,
        subscribers: subscribers.length,
        traffic: getTrafficCount(today),
      });

      const logs = await dataService.getAuditLogs();
      const topLogs = logs.slice(0, 4);
      const mapped: ActivityEntry[] = topLogs.map(log => {
        const d = new Date(log.timestamp);
        return {
          action: log.action,
          user: log.user,
          status: log.status === 'success' ? '已完成' : log.status === 'warning' ? '需注意' : '錯誤',
          day: isNaN(d.getTime()) ? new Date().getDate() : d.getDate(),
          month: isNaN(d.getTime()) ? (new Date().getMonth() + 1) + '月' : (d.getMonth() + 1) + '月',
        };
      });

      setRecentActivities(mapped);
    } catch (err) {
      console.error('Failed to fetch dashboard stats:', err);
    }
  }, []);

  useEffect(() => {
    fetchData();
    setPerformance(getPerformanceIndex());
  }, [fetchData]);

  useRealtimeRefresh('news_items', fetchData);
  useRealtimeRefresh('courses', fetchData);
  useRealtimeRefresh('members', fetchData);
  useRealtimeRefresh('faqs', fetchData);
  useRealtimeRefresh('membership_applications', fetchData);
  useRealtimeRefresh('audit_logs', fetchData);

  const cards = [
    { label: '最新消息', count: stats.news,       icon: <Bell className="text-blue-500" />,   link: '/admin/news',        color: 'bg-blue-50',   trend: '+2'  },
    { label: '認證課程', count: stats.courses,     icon: <BookOpen className="text-orange-500" />, link: '/admin/courses',  color: 'bg-orange-50', trend: 'Hold' },
    { label: '會員管理', count: stats.members,     icon: <Users className="text-green-500" />, link: '/admin/members',      color: 'bg-green-50',  trend: '+5'  },
    { label: '電子報訂閱', count: stats.subscribers, icon: <Mail className="text-primary" />,  link: '/admin/newsletters',  color: 'bg-secondary', trend: '+12' },
  ];

  const getRoleLabel = (role?: string) => {
    switch (role) {
      case 'admin': return '超級管理員 (Admin)';
      case 'staff': return '學會秘書處 (Staff)';
      case 'editor': return '內容編輯員 (Editor)';
      default: return '管理人員';
    }
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="px-3 py-1 bg-primary/10 rounded-full text-[10px] font-black tracking-widest text-primary uppercase">
              Command Center
            </div>
          </div>
          <h1 className="text-4xl font-black text-deep mb-2 tracking-tighter">學會戰略儀表板</h1>
          <p className="text-muted font-medium">歡迎回來，{profile?.displayName || '管理員'}。準備好開始今天的運營了嗎？</p>
        </div>
        <div className="flex gap-10">
          <div className="text-right">
            <span className="text-[10px] font-black text-muted uppercase tracking-widest block mb-1">今日日期</span>
            <div className="flex items-center justify-end gap-2 text-deep font-black">
              <Eye size={16} className="text-primary" />
              <span className="text-xl">{today.getFullYear()}/{today.getMonth() + 1}/{today.getDate()}</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-black text-muted uppercase tracking-widest block mb-1">系統效能</span>
            <div className="flex items-center justify-end gap-2 text-deep font-black">
              <Zap size={16} className="text-green-500" />
              <span className="text-xl text-green-500">{performance}</span>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Link to="/admin/newsletters" className="group p-8 bg-white rounded-[2.5rem] border border-border shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
          <div className="flex justify-between items-start mb-8">
            <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
              <Eye className="text-primary" />
            </div>
            <div className="px-2 py-1 bg-slate-50 rounded-lg text-[10px] font-black text-muted flex items-center gap-1">
              <TrendingUp size={10} className="text-green-500" />
              +15%
            </div>
          </div>
          <div className="flex justify-between items-end">
            <div>
              <span className="text-[10px] font-black text-muted block mb-1 uppercase tracking-widest">今日流量</span>
              <span className="text-3xl font-black text-deep">{stats.traffic}</span>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-secondary flex items-center justify-center text-muted group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
              <ArrowRight size={18} />
            </div>
          </div>
        </Link>
        {cards.filter(c => c.label !== '電子報訂閱').map((card, i) => (
          <Link key={i} to={card.link} className="group p-8 bg-white rounded-[2.5rem] border border-border shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            <div className="flex justify-between items-start mb-8">
              <div className={`w-14 h-14 ${card.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm`}>
                {card.icon}
              </div>
              <div className="px-2 py-1 bg-slate-50 rounded-lg text-[10px] font-black text-muted flex items-center gap-1">
                <TrendingUp size={10} className="text-green-500" />
                {card.trend}
              </div>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <span className="text-[10px] font-black text-muted block mb-1 uppercase tracking-widest">{card.label}</span>
                <span className="text-3xl font-black text-deep">{card.count}</span>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-secondary flex items-center justify-center text-muted group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                <ArrowRight size={18} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity Feed */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[4rem] border border-border shadow-xl">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-xl font-black text-deep flex items-center gap-3 tracking-tight">
              <Activity className="text-primary" /> 最近動態
            </h2>
            <Link to="/admin/audit" className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">查看全部歷史紀錄</Link>
          </div>
          <div className="space-y-6">
            {recentActivities.map((act, i) => (
              <div key={i} className="flex items-center gap-6 p-5 rounded-3xl hover:bg-ivory transition-colors group">
                <div className="w-12 h-12 bg-secondary rounded-2xl flex flex-col items-center justify-center shrink-0">
                  <div className="text-[8px] font-black text-muted leading-none">{act.month}</div>
                  <div className="text-lg font-black text-primary leading-none">{act.day}</div>
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <h4 className="font-black text-deep text-sm leading-tight group-hover:text-primary transition-colors">{act.action}</h4>
                  </div>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-slate-200 rounded-full" />
                      <span className="text-[10px] font-bold text-muted">{act.user}</span>
                    </div>
                    <span className="px-2 py-0.5 bg-slate-100 rounded-md text-[8px] font-black uppercase tracking-widest text-slate-400">
                      {act.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Quick Actions */}
          <div className="bg-deep p-10 rounded-[3.5rem] text-white relative overflow-hidden shadow-2xl">
            <h2 className="text-xl font-black mb-8 text-accent flex items-center gap-3 tracking-tight">
              <Zap /> 核心快捷中心
            </h2>
            <div className="space-y-4 relative z-10">
              <Link to="/admin/content" className="w-full flex items-center justify-between p-5 bg-white/5 hover:bg-white/10 rounded-2xl transition-all group border border-white/5">
                <div className="flex items-center gap-3">
                  <Layout size={18} className="text-primary" />
                  <span className="text-xs font-black uppercase tracking-widest">萬用頁面編輯</span>
                </div>
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-all" />
              </Link>
              <Link to="/admin/news" className="w-full flex items-center justify-between p-5 bg-white/5 hover:bg-white/10 rounded-2xl transition-all group border border-white/5">
                <div className="flex items-center gap-3">
                  <FileCheck size={18} className="text-accent" />
                  <span className="text-xs font-black uppercase tracking-widest">發布新快訊</span>
                </div>
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-all" />
              </Link>
              <Link to="/admin/applications" className="w-full flex items-center justify-between p-5 bg-white/5 hover:bg-white/10 rounded-2xl transition-all group border border-white/5">
                <div className="flex items-center gap-3">
                  <Users size={18} className="text-green-500" />
                  <span className="text-xs font-black uppercase tracking-widest">會員認證審核</span>
                </div>
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-all" />
              </Link>
            </div>
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          </div>

          {/* Auth Status */}
          <div className="bg-secondary p-8 rounded-[3rem] border border-border shadow-inner">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xs font-black text-muted uppercase tracking-widest">身份權限狀態</h3>
              <ShieldCheck size={14} className="text-primary" />
            </div>
            <div className="p-6 bg-white rounded-2xl border border-border">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-black text-lg">
                  {profile?.displayName?.charAt(0) || 'A'}
                </div>
                <div>
                  <div className="text-sm font-black text-deep leading-tight">{profile?.displayName || '管理者'}</div>
                  <div className="text-[10px] font-medium text-muted">{getRoleLabel(profile?.role)}</div>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-50">
                <div className="flex items-center justify-between text-[10px] font-black text-muted uppercase tracking-widest">
                  <span>安全等級</span>
                  <span className="text-green-600">Encrypted</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
