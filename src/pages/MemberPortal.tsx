import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Award, 
  BookOpen, 
  Clock, 
  ChevronRight, 
  LogOut, 
  ShieldCheck, 
  FileText,
  AlertCircle,
  CheckCircle2,
  PlayCircle,
  Settings,
  Download
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { dataService } from '../lib/dataService';
import { Link, useNavigate } from 'react-router-dom';

export function MemberPortal() {
  const { user, profile, loading, hasPermission, logout } = useAuth();
  const navigate = useNavigate();
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate('/login');
      } else if (!hasPermission('loginPortal')) {
        navigate('/');
      }
    }
  }, [user, loading, navigate, hasPermission]);

  const handleAction = (action: string) => {
    setMessage(`「${action}」功能開發中，敬請期待！`);
    setTimeout(() => setMessage(null), 3000);
  };

  useEffect(() => {
    if (!user) return;
    dataService.getEnrollments(user.id).then(setEnrollments).catch(() => {});
    dataService.getApplications().then(apps => {
      setApplications(apps.filter((a: any) => a.email === user.email));
    }).catch(() => {});
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen pt-40 flex justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Fallback user for demo if not logged in
  const displayUser = user || {
    displayName: '測試學員',
    email: 'student@example.com',
    photoURL: null
  };

  const displayProfile = profile || {
    role: 'guest',
    membershipStatus: 'pending'
  };

  const latestApp = applications[0];

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin': return '系統管理員';
      case 'staff': return '學會秘書處';
      case 'editor': return '內容編輯員';
      case 'instructor': return '國際認證培訓師';
      case 'professional': return '認證心理師';
      case 'member': return '正式會員';
      default: return '一般學員';
    }
  };

  return (
    <div className="pt-20 pb-24 bg-ivory min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {message && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 bg-secondary text-deep rounded-2xl text-center font-black border border-border"
          >
            {message}
          </motion.div>
        )}
        {/* Header - Academic Branding */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
          <div className="flex items-center gap-8">
            <div className="relative">
              <div className="w-24 h-24 rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl">
                <img src={displayUser.photoURL || `https://ui-avatars.com/api/?name=${displayUser.displayName}&background=6C8798&color=fff`} alt={displayUser.displayName || ''} className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-accent rounded-2xl flex items-center justify-center border-4 border-white shadow-lg text-white">
                <ShieldCheck size={20} />
              </div>
            </div>
            <div>
              <h1 className="text-4xl font-black text-deep mb-2 tracking-tight">{displayUser.displayName}</h1>
              <div className="flex flex-wrap items-center gap-4 text-muted mt-2">
                <span className="text-sm font-medium">{displayUser.email}</span>
                <span className="w-1.5 h-1.5 bg-border rounded-full"></span>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${['admin', 'staff'].includes(displayProfile?.role) ? 'bg-deep text-white' : 'bg-primary text-white'}`}>
                  {getRoleLabel(displayProfile?.role)}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => navigate('/profile')}
              className="p-4 bg-white text-muted rounded-2xl border border-border hover:text-primary hover:shadow-xl transition-all"
            >
              <Settings size={24} />
            </button>
            <button 
              onClick={() => logout()}
              className="flex items-center gap-3 px-8 py-4 bg-white text-red-500 font-black rounded-2xl border border-border hover:bg-red-50 transition-all shadow-sm"
            >
              <LogOut size={20} /> 登出系統
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left Column: Status & Membership */}
          <div className="lg:col-span-1 space-y-10">
            {/* Membership Status Card */}
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-border relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/50 rounded-bl-[3rem] -z-0"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-10">
                  <h2 className="text-xl font-black text-deep flex items-center gap-3">
                    <Award size={24} className="text-accent" /> 會員權益狀態
                  </h2>
                  <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    displayProfile?.membershipStatus === 'active' ? 'bg-green-100 text-green-600' : 
                    displayProfile?.membershipStatus === 'pending' ? 'bg-amber-100 text-amber-600' : 'bg-slate-200 text-slate-500'
                  }`}>
                    {displayProfile?.membershipStatus === 'active' ? '已認證' : 
                     displayProfile?.membershipStatus === 'pending' ? '審核中' : '未認證'}
                  </span>
                </div>

                {displayProfile?.membershipStatus === 'none' && !latestApp && (
                  <div className="space-y-8">
                    <div className="p-8 bg-secondary rounded-3xl border border-border">
                      <p className="text-sm text-content leading-relaxed font-medium">
                        您目前尚未申請正式會員。成為正式會員可享有課程優惠、專業督導媒合與會員名錄登載。
                      </p>
                    </div>
                    <Link 
                      to="/apply" 
                      className="w-full flex items-center justify-center gap-3 py-5 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark hover:shadow-2xl hover:shadow-primary/20 transition-all"
                    >
                      <FileText size={20} /> 立即申請正式會員
                    </Link>
                  </div>
                )}

                {((latestApp && latestApp.status === 'pending') || displayProfile?.membershipStatus === 'pending') && (
                  <div className="p-8 bg-amber-50 rounded-3xl border border-amber-100 flex items-start gap-5">
                    <Clock className="text-amber-500 shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-black text-amber-800 mb-2">入會申請審核中</h3>
                      <p className="text-sm text-amber-600 leading-relaxed font-medium">
                        學會秘書處已收到您的申請，預計於 3-5 個工作天內完成審核，請留意電子郵件。
                      </p>
                    </div>
                  </div>
                )}

                {displayProfile?.membershipStatus === 'active' && (
                  <div className="space-y-8">
                    <div className="p-8 bg-green-50 rounded-3xl border border-green-100 flex items-start gap-5">
                      <CheckCircle2 className="text-green-500 shrink-0 mt-1" size={24} />
                      <div>
                        <h3 className="font-black text-green-800 mb-2">正式會員身分</h3>
                        <p className="text-sm text-green-600 leading-relaxed font-medium">
                          您的會員資格有效至 2026-12-31。
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="p-6 bg-secondary rounded-3xl text-center border border-border">
                        <span className="block text-3xl font-black text-primary">12</span>
                        <span className="text-[10px] text-muted font-black uppercase tracking-widest mt-1 block">累積學分</span>
                      </div>
                      <div className="p-6 bg-secondary rounded-3xl text-center border border-border">
                        <span className="block text-3xl font-black text-primary">3</span>
                        <span className="text-[10px] text-muted font-black uppercase tracking-widest mt-1 block">完訓課程</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Links - Academic Hub */}
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-border">
              <h2 className="text-xl font-black text-deep mb-8 tracking-tight">專業成長導航</h2>
              <div className="space-y-4">
                {[
                  { to: '/portal/courses', icon: BookOpen, label: '我的課程中心' },
                  { to: '/portal/orders', icon: FileText, label: '我的訂單紀錄' },
                  { to: '/portal/certificates', icon: Download, label: '完訓證書管理' },
                  { to: '/portal/directory-settings', icon: Award, label: '名錄公開設定' },
                  { to: '/portal/governance-directory', icon: ShieldCheck, label: '會員治理名錄' },
                  { to: '/portal/membership', icon: ShieldCheck, label: '會員身分權益' },
                  { to: '/portal/applications', icon: FileText, label: '認證申請進度' }
                ].map((link, i) => (
                  <Link key={i} to={link.to} className="flex items-center justify-between p-5 rounded-2xl hover:bg-secondary transition-all group border border-transparent hover:border-border">
                    <div className="flex items-center gap-4 text-content font-black group-hover:text-primary transition-colors">
                      <link.icon size={20} className="text-accent" /> {link.label}
                    </div>
                    <ChevronRight size={18} className="text-muted group-hover:text-primary transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Courses & Progress */}
          <div className="lg:col-span-2 space-y-10">
            <div className="bg-white p-12 rounded-[4rem] shadow-xl border border-border">
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-3xl font-black text-deep flex items-center gap-4 tracking-tight">
                  <PlayCircle size={36} className="text-accent" /> 我的學習進度
                </h2>
                <Link to="/courses" className="text-sm font-black text-primary hover:underline tracking-widest uppercase">
                  Explore More
                </Link>
              </div>

              {enrollments.length === 0 ? (
                <div className="text-center py-24 bg-secondary rounded-[3rem] border-4 border-dashed border-border">
                  <BookOpen size={64} className="text-muted mx-auto mb-6 opacity-30" />
                  <p className="text-muted font-black text-xl">您目前尚未報名任何課程</p>
                  <Link to="/courses" className="inline-block mt-8 px-10 py-4 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark hover:shadow-2xl transition-all">
                    立即探索培訓課程
                  </Link>
                </div>
              ) : (
                <div className="space-y-8">
                  {enrollments.map((enroll) => (
                    <div key={enroll.id} className="p-8 bg-secondary/30 border border-border rounded-[2.5rem] hover:shadow-2xl transition-all group relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-2 h-full bg-accent"></div>
                      <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                        <div className="w-full md:w-48 aspect-video bg-white rounded-2xl overflow-hidden shadow-inner">
                          <img src={enroll.courseImage || 'https://picsum.photos/seed/course/400/225'} alt={enroll.courseTitle} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        </div>
                        <div className="flex-grow">
                          <h3 className="text-2xl font-black text-deep mb-3 group-hover:text-primary transition-colors leading-tight">{enroll.courseTitle}</h3>
                          <div className="flex flex-wrap items-center gap-4 text-xs text-muted font-black uppercase tracking-widest mb-6">
                            <span className="flex items-center gap-2 bg-white px-3 py-1 rounded-lg border border-border"><Clock size={14} className="text-accent" /> 已學習 {enroll.progress}%</span>
                            <span className="w-1.5 h-1.5 bg-border rounded-full"></span>
                            <span>上次存取: {new Date(enroll.lastAccessed).toLocaleDateString()}</span>
                          </div>
                          <div className="w-full h-3 bg-white rounded-full overflow-hidden shadow-inner border border-border">
                            <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${enroll.progress}%` }}></div>
                          </div>
                        </div>
                        <Link
                          to={`/course/${enroll.courseId}/player`}
                          className="w-full md:w-auto px-10 py-5 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark hover:shadow-2xl hover:-translate-y-1 transition-all text-center"
                        >
                          {enroll.progress === 100 ? '複習課程' : '繼續學習'}
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Student Announcements - Academic Style */}
            <div className="bg-white p-12 rounded-[4rem] shadow-xl border border-border">
              <h2 className="text-2xl font-black text-deep mb-10 tracking-tight">學員專屬公告</h2>
              <div className="space-y-8">
                <div className="flex gap-8 items-start p-8 rounded-[2.5rem] hover:bg-secondary transition-all border border-transparent hover:border-border group">
                  <div className="w-16 h-16 bg-accent text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform">
                    <AlertCircle size={32} />
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest mb-2 block">重要通知 | 2026-04-01</span>
                    <h3 className="text-xl font-black text-deep mb-3">2026 年度會員大會報名開始</h3>
                    <p className="text-content leading-relaxed font-medium">
                      本年度會員大會將於 5 月 15 日舉行，請各位會員踴躍參加，並於 4 月底前完成線上報名。現場將提供專題講座與專業交流茶會。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
