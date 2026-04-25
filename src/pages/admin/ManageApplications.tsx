import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Search, 
  User,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { dataService } from '../../lib/dataService';
import { useRealtimeRefresh } from '../../hooks/useRealtimeRefresh';

export function ManageApplications() {
  const { hasPermission, loading } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedApp, setSelectedApp] = useState<any | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    if (!loading && !hasPermission('manageApplications')) {
      navigate('/admin/dashboard');
    }
  }, [hasPermission, loading, navigate]);

  const fetchApps = async () => {
    try {
      const data = await dataService.getApplications();
      setApplications(data);
    } catch (err) {
      console.error('Failed to fetch applications:', err);
    }
  };

  useEffect(() => {
    fetchApps();
  }, []);

  useRealtimeRefresh('membership_applications', fetchApps);

  const handleStatusUpdate = async (app: any, newStatus: 'approved' | 'rejected') => {
    setIsProcessing(true);
    try {
      await dataService.updateApplicationStatus(app.id, newStatus);
      
      // Update local state
      await fetchApps();
      
      setSelectedApp(null);
      setMessage({ type: 'success', text: `已${newStatus === 'approved' ? '核准' : '拒絕'} ${app.name} 的申請` });
      setTimeout(() => setMessage(null), 3000);
      
      await dataService.logActivity(
        `${newStatus === 'approved' ? '核准' : '拒絕'}入會申請: ${app.name}`, 
        'Members', 
        newStatus === 'approved' ? 'success' : 'warning'
      );
    } catch (error) {
      console.error('Error updating application status:', error);
      setMessage({ type: 'error', text: '操作失敗' });
    } finally {
      setIsProcessing(false);
    }
  };

  const filteredApps = applications.filter(app => 
    app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-black text-deep flex items-center gap-4 tracking-tight">
          <FileText className="text-accent" size={32} /> 入會申請審核
        </h1>
      </div>

      {message && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-6 rounded-3xl font-black text-center border uppercase tracking-widest text-xs ${
            message.type === 'success' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-600 border-red-100'
          }`}
        >
          {message.text}
        </motion.div>
      )}

      <div className="flex flex-col lg:flex-row gap-10">
        {/* List */}
        <div className="lg:w-1/2 space-y-8">
          <div className="relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-muted" size={20} />
            <input
              type="text"
              placeholder="搜尋申請人姓名或 Email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-8 py-5 bg-white border border-border rounded-[2rem] shadow-sm outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content"
            />
          </div>

          <div className="bg-white rounded-[3rem] border border-border shadow-sm overflow-hidden">
            {filteredApps.length === 0 ? (
              <div className="p-16 text-center text-muted font-black text-lg">
                目前沒有待處理的申請
              </div>
            ) : (
              <div className="divide-y divide-border">
                {filteredApps.map((app) => (
                  <button
                    key={app.id}
                    onClick={() => setSelectedApp(app)}
                    className={`w-full flex items-center justify-between p-8 hover:bg-secondary/30 transition-all text-left group ${selectedApp?.id === app.id ? 'bg-secondary/50' : ''}`}
                  >
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center text-muted group-hover:bg-primary group-hover:text-white transition-all">
                        <User size={24} />
                      </div>
                      <div>
                        <h3 className="font-black text-deep text-lg tracking-tight">{app.name}</h3>
                        <p className="text-sm text-muted font-medium">{app.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                        app.status === 'approved' ? 'bg-green-50 text-green-600 border-green-100' : 
                        app.status === 'rejected' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                      }`}>
                        {app.status === 'approved' ? '通過' : app.status === 'rejected' ? '拒絕' : '待審核'}
                      </span>
                      <ChevronRight size={20} className="text-muted group-hover:text-primary transition-all" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Detail View */}
        <div className="lg:w-1/2">
          {selectedApp ? (
            <div className="bg-white p-12 rounded-[4rem] shadow-2xl border border-border sticky top-10">
              <div className="flex justify-between items-start mb-12">
                <h2 className="text-3xl font-black text-deep tracking-tight">申請詳情</h2>
                <button onClick={() => setSelectedApp(null)} className="p-2 text-muted hover:text-primary transition-colors">
                  <XCircle size={32} />
                </button>
              </div>

              <div className="space-y-10">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <span className="text-[10px] font-black text-muted uppercase tracking-widest block ml-1">姓名</span>
                    <p className="text-xl font-black text-deep tracking-tight">{selectedApp.name}</p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] font-black text-muted uppercase tracking-widest block ml-1">電子郵件</span>
                    <p className="text-xl font-black text-deep tracking-tight">{selectedApp.email}</p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] font-black text-muted uppercase tracking-widest block ml-1">聯絡電話</span>
                    <p className="text-xl font-black text-deep tracking-tight">{selectedApp.phone}</p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] font-black text-muted uppercase tracking-widest block ml-1">專業職稱</span>
                    <p className="text-xl font-black text-deep tracking-tight">{selectedApp.profession}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-black text-muted uppercase tracking-widest block ml-1">執業機構 / 就讀學校</span>
                  <p className="text-xl font-black text-deep tracking-tight">{selectedApp.institution}</p>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-black text-muted uppercase tracking-widest block ml-1">專業證照號碼</span>
                  <p className="text-xl font-black text-deep tracking-tight">{selectedApp.licenseNumber || '未提供'}</p>
                </div>

                {selectedApp.certificate && (
                  <div className="space-y-4">
                    <span className="text-[10px] font-black text-muted uppercase tracking-widest block ml-1">證照影本</span>
                    <div className="aspect-video bg-secondary rounded-[2rem] overflow-hidden border border-border shadow-inner">
                      <img src={selectedApp.certificate} alt="Certificate" className="w-full h-full object-contain" />
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  <span className="text-[10px] font-black text-muted uppercase tracking-widest block ml-1">入會動機</span>
                  <p className="text-content leading-relaxed bg-secondary p-8 rounded-[2rem] font-medium border border-border">
                    {selectedApp.reason || '無'}
                  </p>
                </div>

                {selectedApp.status === 'pending' && (
                  <div className="pt-8 flex gap-6">
                    <button
                      disabled={isProcessing}
                      onClick={() => handleStatusUpdate(selectedApp, 'approved')}
                      className="flex-grow flex items-center justify-center gap-3 py-6 bg-green-500 text-white font-black rounded-2xl hover:bg-green-600 transition-all shadow-xl shadow-green-100 disabled:opacity-50 uppercase tracking-widest text-xs"
                    >
                      <CheckCircle2 size={24} /> 核准入會
                    </button>
                    <button
                      disabled={isProcessing}
                      onClick={() => handleStatusUpdate(selectedApp, 'rejected')}
                      className="flex-grow flex items-center justify-center gap-3 py-6 bg-red-500 text-white font-black rounded-2xl hover:bg-red-600 transition-all shadow-xl shadow-red-100 disabled:opacity-50 uppercase tracking-widest text-xs"
                    >
                      <XCircle size={24} /> 拒絕申請
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center bg-secondary/30 border-4 border-dashed border-border rounded-[4rem] p-16 text-center">
              <div>
                <Clock size={80} className="text-border mx-auto mb-8" />
                <p className="text-muted font-black text-xl tracking-tight">請從左側選擇申請案進行審核</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
