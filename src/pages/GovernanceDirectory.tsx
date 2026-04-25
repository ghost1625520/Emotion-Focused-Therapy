import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, ShieldCheck, Mail, Phone, MapPin, Award, ArrowLeft, Download, ExternalLink, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { dataService, Member } from '../lib/dataService';

export function GovernanceDirectory() {
  const { user, loading, isMember, hasPermission } = useAuth();
  const navigate = useNavigate();
  const [members, setMembers] = useState<Member[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'trainer' | 'supervisor' | 'therapist'>('all');

  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate('/login');
      } else if (!isMember && !hasPermission('loginAdmin')) {
        navigate('/portal');
      }
    }
  }, [user, loading, isMember, hasPermission, navigate]);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const data = await dataService.getMembers();
        setMembers(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Failed to fetch governance directory members:', err);
        setMembers([]);
      }
    };
    fetchMembers();
  }, []);

  const filteredMembers = members.filter(m => {
    const matchesSearch = (m.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (m.location || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (m.specialty || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (m.institution?.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = activeCategory === 'all' || m.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  if (loading || !user) return null;

  return (
    <div className="pt-20 pb-24 bg-ivory min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate('/portal')}
          className="flex items-center gap-2 text-muted hover:text-primary font-black mb-8 transition-colors uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> 返回個人儀表板
        </button>

        <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-border mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-deep text-white rounded-2xl flex items-center justify-center shadow-lg shadow-deep/10">
                  <ShieldCheck size={32} />
                </div>
                <div>
                  <h1 className="text-4xl font-black text-deep mb-1 tracking-tight">會員治理名錄</h1>
                  <p className="text-muted font-medium tracking-wide uppercase text-xs">Internal Membership Governance Directory</p>
                </div>
              </div>
              <p className="text-lg text-content leading-relaxed font-medium">
                本名錄僅供學會內部治理與專業交流使用。您可以查閱所有具備正式會員資格之專業人員的詳細聯絡資訊與認證狀態。
              </p>
            </div>
            <div className="flex gap-4">
              <button className="px-8 py-4 bg-deep text-white font-black rounded-2xl hover:bg-black transition-all flex items-center gap-3">
                <Download size={20} /> 匯出名冊 (CSV)
              </button>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="space-y-8 mb-16">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="relative flex-grow">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-muted" size={22} />
                <input 
                  type="text" 
                  placeholder="搜尋姓名、地區、專長 or 執業機構..." 
                  className="w-full pl-16 pr-6 py-5 bg-secondary border border-border rounded-3xl focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                {['all', 'trainer', 'supervisor', 'therapist'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat as any)}
                    className={`px-8 py-5 rounded-2xl text-sm font-black transition-all uppercase tracking-widest ${
                      activeCategory === cat 
                        ? 'bg-primary text-white shadow-xl shadow-primary/20' 
                        : 'bg-secondary border border-border text-muted hover:bg-border/50'
                    }`}
                  >
                    {cat === 'all' ? '全部' : 
                     cat === 'trainer' ? '培訓師' : 
                     cat === 'supervisor' ? '督導' : '治療師'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Members Table */}
          <div className="bg-secondary rounded-[3rem] border border-border overflow-hidden shadow-inner">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white/50 border-b border-border">
                  <tr>
                    <th className="px-10 py-8 text-[10px] font-black text-muted uppercase tracking-widest">會員姓名</th>
                    <th className="px-10 py-8 text-[10px] font-black text-muted uppercase tracking-widest">認證資格</th>
                    <th className="px-10 py-8 text-[10px] font-black text-muted uppercase tracking-widest">聯絡方式</th>
                    <th className="px-10 py-8 text-[10px] font-black text-muted uppercase tracking-widest">執業地區</th>
                    <th className="px-10 py-8 text-[10px] font-black text-muted uppercase tracking-widest">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredMembers.map((member) => (
                    <tr key={member.id} className="hover:bg-white transition-colors group">
                      <td className="px-10 py-8">
                        <div className="flex items-center gap-5">
                          <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-white shadow-lg">
                            <img src={member.image || `https://ui-avatars.com/api/?name=${member.name}&background=6C8798&color=fff`} alt={member.name} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <div className="font-black text-deep text-lg">{member.name}</div>
                            <div className="text-xs text-muted font-bold">{member.title}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <span className="px-4 py-2 bg-primary/10 text-primary text-[10px] font-black rounded-full uppercase tracking-widest border border-primary/20">
                          {member.status}
                        </span>
                      </td>
                      <td className="px-10 py-8">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm text-content font-medium">
                            <Mail size={14} className="text-accent" /> {(member as any).email || 'member@example.com'}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-content font-medium">
                            <Phone size={14} className="text-accent" /> {(member as any).phone || '0912-345-678'}
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <div className="flex items-center gap-2 text-sm text-content font-medium">
                          <MapPin size={16} className="text-accent" /> {member.location}
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <div className="flex gap-3">
                          <button className="p-3 bg-white text-muted rounded-xl border border-border hover:text-primary hover:shadow-lg transition-all">
                            <MessageSquare size={18} />
                          </button>
                          <button className="p-3 bg-white text-muted rounded-xl border border-border hover:text-primary hover:shadow-lg transition-all">
                            <ExternalLink size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {filteredMembers.length === 0 && (
            <div className="text-center py-32 bg-secondary rounded-[3rem] border-4 border-dashed border-border mt-8">
              <Search size={64} className="text-muted mx-auto mb-6 opacity-30" />
              <p className="text-muted font-black text-xl">找不到符合條件的會員</p>
            </div>
          )}
        </div>

        {/* Governance Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-10 bg-deep text-white rounded-[3rem] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-[3rem]"></div>
            <h3 className="text-xl font-black mb-4 tracking-tight relative z-10">治理規範</h3>
            <p className="text-sm text-slate-300 leading-relaxed font-medium relative z-10 mb-8">
              本名錄資訊僅供學會內部公務使用，嚴禁將會員聯絡資訊用於商業推廣或未經授權之第三方。
            </p>
            <button className="text-xs font-black text-accent uppercase tracking-widest hover:underline relative z-10">
              閱讀完整治理守則
            </button>
          </div>
          <div className="p-10 bg-white text-deep rounded-[3rem] border border-border shadow-xl">
            <h3 className="text-xl font-black mb-4 tracking-tight">資料更新</h3>
            <p className="text-sm text-content leading-relaxed font-medium mb-8">
              若您的個人資訊有誤或需要更新，請至個人設定頁面進行修改，系統將於 24 小時內同步。
            </p>
            <button 
              onClick={() => navigate('/profile')}
              className="text-xs font-black text-primary uppercase tracking-widest hover:underline"
            >
              前往個人設定
            </button>
          </div>
          <div className="p-10 bg-accent/10 text-deep rounded-[3rem] border border-accent/20 shadow-xl">
            <h3 className="text-xl font-black mb-4 tracking-tight">隱私設定</h3>
            <p className="text-sm text-content leading-relaxed font-medium mb-8">
              您可以自行決定是否要在「對外專業服務名錄」中公開您的聯絡資訊與執業地點。
            </p>
            <button className="text-xs font-black text-primary uppercase tracking-widest hover:underline">
              調整公開設定
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
