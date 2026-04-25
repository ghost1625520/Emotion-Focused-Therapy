import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BarChart3, TrendingUp, Users, ShoppingBag, Download, PieChart as PieIcon } from 'lucide-react';
import { dataService } from '../../lib/dataService';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as ReTooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const revenueData = [
  { month: '1月', revenue: 120000 },
  { month: '2月', revenue: 150000 },
  { month: '3月', revenue: 180000 },
  { month: '4月', revenue: 245000 },
];

const memberGrowthData = [
  { name: '認證治療師', value: 150 },
  { name: '認證督導', value: 25 },
  { name: 'LEVEL A', value: 890 },
  { name: '普通會員', value: 1200 },
];

const COLORS = ['#B5935B', '#263238', '#607D8B', '#90A4AE'];

function exportReportCSV() {
  const today = new Date().toISOString().slice(0, 10);
  const rows = [
    ['報表類型', '項目', '數值', '趨勢'],
    ['月度營收', '本月營收 (NT$)', '245000', '+12%'],
    ['月度營收', '1月', '120000', ''],
    ['月度營收', '2月', '150000', ''],
    ['月度營收', '3月', '180000', ''],
    ['月度營收', '4月', '245000', ''],
    ['會員組成', '認證治療師', '150', ''],
    ['會員組成', '認證督導', '25', ''],
    ['會員組成', 'LEVEL A', '890', ''],
    ['會員組成', '普通會員', '1200', ''],
    ['關鍵指標', '新增會員', '42', '+5%'],
    ['關鍵指標', '課程報名數', '156', '+18%'],
    ['關鍵指標', '活躍學員', '892', '+3%'],
  ];
  const csv = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `report_${today}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function AdminReports() {
  const { hasPermission, loading } = useAuth();
  const navigate = useNavigate();
  const [memberData, setMemberData] = useState<{ name: string; value: number }[]>([]);
  const [reportStats, setReportStats] = useState([
    { label: '最新消息數量', value: '0', trend: '', icon: TrendingUp, color: 'bg-green-500' },
    { label: '認證心理師', value: '0', trend: '+5%', icon: Users, color: 'bg-blue-500' },
    { label: '開設課程數', value: '0', trend: '+18%', icon: ShoppingBag, color: 'bg-purple-500' },
    { label: '系統操作紀錄', value: '0', trend: '+3%', icon: BarChart3, color: 'bg-amber-500' }
  ]);

  useEffect(() => {
    if (!loading && !hasPermission('manageReports')) {
      navigate('/admin/dashboard');
    }
  }, [hasPermission, loading, navigate]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [members, courses, newsData, logs] = await Promise.all([
          dataService.getMembers(),
          dataService.getCourses(),
          dataService.getNews(),
          dataService.getAuditLogs()
        ]);

        // Group members by category/title for the pie chart
        const distribution = [
          { name: '認證培訓員', value: members.filter(m => m.category === 'trainer').length },
          { name: '認證督導', value: members.filter(m => m.category === 'supervisor').length },
          { name: 'LEVEL A 認證', value: members.filter(m => m.category === 'level_a').length },
          { name: '基礎會員', value: members.filter(m => !['trainer', 'supervisor', 'level_a'].includes(m.category)).length },
        ];
        setMemberData(distribution);

        setReportStats([
          { label: '最新消息數量', value: newsData.length.toString(), trend: `+${newsData.length}`, icon: TrendingUp, color: 'bg-green-500' },
          { label: '認證心理師', value: members.length.toString(), trend: `+${members.length}`, icon: Users, color: 'bg-blue-500' },
          { label: '開設課程數', value: courses.length.toString(), trend: `+${courses.length}`, icon: ShoppingBag, color: 'bg-purple-500' },
          { label: '系統操作紀錄', value: logs.length.toString(), trend: `+${logs.length}`, icon: BarChart3, color: 'bg-amber-500' }
        ]);
      } catch (err) {
        console.error('Failed to fetch report statistics:', err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-deep tracking-tight mb-2">數據統計與報表</h1>
          <p className="text-muted font-medium">監控平台營運數據與成長趨勢</p>
        </div>
        <button
          onClick={exportReportCSV}
          className="flex items-center gap-2 px-8 py-4 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark hover:shadow-xl transition-all text-xs uppercase tracking-widest"
        >
          <Download size={18} /> 匯出完整報表
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {reportStats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-[2.5rem] border border-border shadow-sm hover:shadow-xl transition-all"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={`w-14 h-14 ${stat.color} text-white rounded-2xl flex items-center justify-center shadow-lg shadow-primary/10`}>
                <stat.icon size={28} />
              </div>
              <span className="text-[10px] font-black text-green-600 bg-green-50 px-3 py-1.5 rounded-xl uppercase tracking-widest">{stat.trend}</span>
            </div>
            <h3 className="text-muted font-black text-[10px] uppercase tracking-widest mb-2">{stat.label}</h3>
            <p className="text-3xl font-black text-deep tracking-tight">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-white p-12 rounded-[3.5rem] border border-border shadow-sm">
          <h3 className="text-xl font-black text-deep mb-8 tracking-tight flex items-center gap-3">
             <TrendingUp className="text-primary" /> 月度營收趨勢
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#B5935B" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#B5935B" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900 }} />
                <ReTooltip 
                   contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                   itemStyle={{ fontSize: '0.75rem', fontWeight: 900 }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#B5935B" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-12 rounded-[3.5rem] border border-border shadow-sm">
          <h3 className="text-xl font-black text-deep mb-8 tracking-tight flex items-center gap-3">
             <PieIcon className="text-secondary" /> 會員組成比例
          </h3>
          <div className="h-72 flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={memberData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {memberData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <ReTooltip 
                   contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                   itemStyle={{ fontSize: '0.75rem', fontWeight: 900 }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="w-1/2 space-y-3">
               {memberData.map((item, i) => (
                 <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                       <span className="text-xs font-bold text-muted">{item.name}</span>
                    </div>
                    <span className="text-xs font-black text-deep">{item.value}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
