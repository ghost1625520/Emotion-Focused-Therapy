import { useState, useMemo, useEffect } from 'react';
import { ClipboardCheck, Shield, Clock, User, HardDrive, Filter, ChevronDown, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { dataService, AuditLog } from '../../lib/dataService';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const PAGE_SIZE = 5;

const STATUS_LABELS: Record<AuditLog['status'], string> = {
  success: '成功',
  warning: '警告',
  error: '錯誤',
};

const MODULE_OPTIONS = ['全部模組', 'CMS', 'Members', 'Auth', 'Courses', 'Reports', 'News', 'FAQ', 'Settings'];

export default function ManageAudit() {
  const { hasPermission, loading } = useAuth();
  const navigate = useNavigate();
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [moduleFilter, setModuleFilter] = useState('全部模組');
  const [statusFilter, setStatusFilter] = useState<'all' | AuditLog['status']>('all');
  const [showFilter, setShowFilter] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    if (!loading && !hasPermission('manageAudit')) {
      navigate('/admin/dashboard');
    }
  }, [hasPermission, loading, navigate]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const data = await dataService.getAuditLogs();
        setLogs(data);
      } catch (err) {
        console.error('Failed to fetch audit logs:', err);
      }
    };
    fetchLogs();
  }, []);

  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      const matchModule = moduleFilter === '全部模組' || log.module === moduleFilter;
      const matchStatus = statusFilter === 'all' || log.status === statusFilter;
      return matchModule && matchStatus;
    });
  }, [logs, moduleFilter, statusFilter]);

  const visibleLogs = filteredLogs.slice(0, visibleCount);
  const hasMore = visibleCount < filteredLogs.length;

  const resetFilters = () => {
    setModuleFilter('全部模組');
    setStatusFilter('all');
    setVisibleCount(PAGE_SIZE);
  };

  const isFiltering = moduleFilter !== '全部模組' || statusFilter !== 'all';

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Shield className="text-primary" size={20} />
            <span className="text-[10px] font-black text-muted uppercase tracking-widest">Security &amp; Audit</span>
          </div>
          <h1 className="text-3xl font-black text-deep tracking-tight">系統操作日誌</h1>
          <p className="text-muted font-medium">完整記錄所有管理人員的操作行為，確保系統安全性與透明度。</p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => setShowFilter(v => !v)}
            className={cn(
              "px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all border",
              showFilter
                ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                : "bg-white border-border hover:bg-slate-50"
            )}
          >
            <Filter size={14} /> 篩選條件
            <ChevronDown size={12} className={cn("transition-transform", showFilter && "rotate-180")} />
          </button>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilter && (
        <div className="bg-white rounded-[2.5rem] border border-border shadow-xl p-8">
          <div className="flex flex-wrap gap-8 items-end">
            <div className="space-y-3 flex-1 min-w-[200px]">
              <label className="text-[10px] font-black text-muted uppercase tracking-widest">所屬模組</label>
              <select
                value={moduleFilter}
                onChange={e => { setModuleFilter(e.target.value); setVisibleCount(PAGE_SIZE); }}
                className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-xl text-sm font-bold focus:ring-2 focus:ring-primary outline-none"
              >
                {MODULE_OPTIONS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div className="space-y-3 flex-1 min-w-[160px]">
              <label className="text-[10px] font-black text-muted uppercase tracking-widest">執行狀態</label>
              <div className="flex gap-2">
                {(['all', 'success', 'warning', 'error'] as const).map(s => (
                  <button
                    key={s}
                    onClick={() => { setStatusFilter(s); setVisibleCount(PAGE_SIZE); }}
                    className={cn(
                      "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border",
                      statusFilter === s
                        ? s === 'all' ? "bg-deep text-white border-deep"
                          : s === 'success' ? "bg-green-500 text-white border-green-500"
                          : s === 'warning' ? "bg-orange-500 text-white border-orange-500"
                          : "bg-red-500 text-white border-red-500"
                        : "bg-white border-border text-muted hover:bg-secondary"
                    )}
                  >
                    {s === 'all' ? '全部' : STATUS_LABELS[s]}
                  </button>
                ))}
              </div>
            </div>
            {isFiltering && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 text-xs font-black text-muted hover:text-red-500 transition-colors uppercase tracking-widest"
              >
                <X size={14} /> 清除篩選
              </button>
            )}
          </div>
          {isFiltering && (
            <p className="mt-4 text-xs text-muted font-medium">
              找到 <span className="font-black text-primary">{filteredLogs.length}</span> 筆符合條件的紀錄
            </p>
          )}
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-border shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500">
            <ClipboardCheck size={24} />
          </div>
          <div>
            <div className="text-[10px] font-black text-muted uppercase tracking-widest leading-none mb-1">總紀錄數</div>
            <div className="text-2xl font-black text-deep">{logs.length}</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-border shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500">
            <Clock size={24} />
          </div>
          <div>
            <div className="text-[10px] font-black text-muted uppercase tracking-widest leading-none mb-1">警告/錯誤數</div>
            <div className="text-2xl font-black text-deep">
              {logs.filter(l => l.status !== 'success').length}
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-border shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-500">
            <HardDrive size={24} />
          </div>
          <div>
            <div className="text-[10px] font-black text-muted uppercase tracking-widest leading-none mb-1">系統健康度</div>
            <div className="text-2xl font-black text-deep">正常</div>
          </div>
        </div>
      </div>

      {/* Log Table */}
      <div className="bg-white rounded-[3rem] border border-border shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-ivory border-b border-border">
                <th className="px-8 py-5 text-[10px] font-black text-muted uppercase tracking-widest">操作人員</th>
                <th className="px-8 py-5 text-[10px] font-black text-muted uppercase tracking-widest">行為描述</th>
                <th className="px-8 py-5 text-[10px] font-black text-muted uppercase tracking-widest">所屬模組</th>
                <th className="px-8 py-5 text-[10px] font-black text-muted uppercase tracking-widest">執行時間</th>
                <th className="px-8 py-5 text-[10px] font-black text-muted uppercase tracking-widest">狀態</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-muted">
                        <User size={14} />
                      </div>
                      <div>
                        <div className="text-sm font-black text-deep leading-none mb-1">{log.user}</div>
                        <div className="text-[10px] font-medium text-muted">{log.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-deep">{log.action}</td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1 bg-secondary rounded-lg text-[10px] font-black uppercase tracking-widest text-primary border border-border">
                      {log.module}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-xs text-muted font-medium">{log.timestamp}</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        log.status === 'success' ? 'bg-green-500' :
                        log.status === 'warning' ? 'bg-orange-500' : 'bg-red-500'
                      )} />
                      <span className="text-[10px] font-black uppercase tracking-widest">
                        {STATUS_LABELS[log.status]}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredLogs.length === 0 && (
            <div className="p-20 text-center">
              <p className="text-muted font-medium">無符合條件的紀錄</p>
              <button onClick={resetFilters} className="mt-4 text-xs font-black text-primary uppercase tracking-widest">
                清除篩選
              </button>
            </div>
          )}
        </div>

        {/* Load More / Info */}
        <div className="p-8 border-t border-border bg-slate-50 flex justify-between items-center">
          <span className="text-xs text-muted font-medium">
            顯示 {Math.min(visibleCount, filteredLogs.length)} / {filteredLogs.length} 筆
          </span>
          {hasMore ? (
            <button
              onClick={() => setVisibleCount(v => v + PAGE_SIZE)}
              className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline"
            >
              加載更多歷史數據
            </button>
          ) : filteredLogs.length > PAGE_SIZE ? (
            <button
              onClick={() => setVisibleCount(PAGE_SIZE)}
              className="text-[10px] font-black text-muted uppercase tracking-widest hover:underline"
            >
              收起
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
