import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Award, ShieldCheck, ChevronDown, CheckCircle2, User, Filter, Map as MapIcon, List, Navigation } from 'lucide-react';
import { useState, useEffect } from 'react';
import { dataService, Member, MemberCategory } from '../lib/dataService';

export function MemberDirectory() {
  const [members, setMembers] = useState<Member[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [regionFilter, setRegionFilter] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | MemberCategory>('all');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const data = await dataService.getMembers();
        setMembers(data);
      } catch (err) {
        console.error('Failed to fetch members:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  const filteredMembers = members.filter(m => {
    const matchesSearch = 
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.institution?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRegion = regionFilter === '' || m.location.includes(regionFilter);
    const matchesCategory = activeCategory === 'all' || m.category === activeCategory;
    
    return matchesSearch && matchesRegion && matchesCategory;
  });

  const recommendedMembers = filteredMembers.filter(m => m.category !== 'level_a');
  const levelAMembers = filteredMembers.filter(m => m.category === 'level_a');

  const categories: { id: 'all' | MemberCategory; label: string }[] = [
    { id: 'all', label: '全部' },
    { id: 'trainer', label: '培訓師' },
    { id: 'supervisor', label: '督導' },
    { id: 'therapist', label: '治療師' },
    { id: 'level_a', label: 'LEVEL A 完訓' },
  ];

  return (
    <div className="bg-ivory min-h-screen">
      {/* Hero Section */}
      <section className="bg-deep pt-32 pb-24 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-bold tracking-[0.2em] text-primary-light mb-4 uppercase"
            >
              Certified Practitioners
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-black mb-8 leading-tight tracking-tighter"
            >
              國際認證名錄
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-white font-medium leading-relaxed max-w-2xl opacity-90"
            >
              尋找經過專業 EFT 培訓的治療師。我們提供即時的名錄查詢與地圖分佈，協助您媒合最合適的專業支援。
            </motion.p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/4"></div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        {/* Filter & Toggle Bar */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-border/50 mb-16">
          <div className="flex flex-col lg:flex-row gap-6 mb-8">
            <div className="relative flex-grow lg:w-1/4">
              <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-primary" size={20} />
              <select 
                className="w-full pl-14 pr-10 py-5 bg-secondary/50 border border-border rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all appearance-none font-bold text-deep cursor-pointer"
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
              >
                <option value="">選擇地區 (全台)</option>
                <option value="台北">台北市</option>
                <option value="台中">台中市</option>
                <option value="高雄">高雄市</option>
                <option value="桃園">桃園市</option>
              </select>
              <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-muted pointer-events-none" size={18} />
            </div>
            <div className="relative flex-grow lg:w-2/4">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-primary" size={20} />
              <input 
                type="text" 
                placeholder="搜尋關鍵字、姓名、執業機構" 
                className="w-full pl-14 pr-6 py-5 bg-secondary/50 border border-border rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-bold text-deep"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            {/* View Mode Toggle */}
            <div className="flex bg-secondary/50 p-1.5 rounded-2xl border border-border shrink-0">
               <button 
                 onClick={() => setViewMode('list')}
                 className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${viewMode === 'list' ? 'bg-white text-primary shadow-sm' : 'text-muted'}`}
               >
                 <List size={16} /> 列表
               </button>
               <button 
                 onClick={() => setViewMode('map')}
                 className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${viewMode === 'map' ? 'bg-white text-primary shadow-sm' : 'text-muted'}`}
               >
                 <MapIcon size={16} /> 地圖
               </button>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[10px] font-black text-muted uppercase tracking-[0.2em] mr-2 flex items-center gap-2">
              <Filter size={14} /> 資格篩選
            </span>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-8 py-3 rounded-xl text-xs font-black transition-all border ${
                  activeCategory === cat.id 
                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' 
                    : 'bg-white text-muted border-border hover:bg-secondary'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 space-y-4">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="text-muted font-black uppercase tracking-widest text-xs">正在載入名錄資料...</p>
            </div>
          ) : viewMode === 'list' ? (
            <motion.div
              key="list"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Existing Recommended Members List Section */}
              <div className="mb-32">
                <div className="mb-12">
                  <h2 className="text-2xl font-black text-deep mb-2 tracking-tight">推薦心理師 (培訓師、督導、治療師)</h2>
                  <p className="text-xs font-bold text-muted uppercase tracking-[0.2em]">Recommended Certified Practitioners</p>
                </div>

                <div className="space-y-8">
                  {recommendedMembers.map((member) => (
                    <motion.div 
                      key={member.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="bg-white border border-border/50 rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all flex flex-col md:flex-row p-8 gap-10 group"
                    >
                      {/* Image Section */}
                      <div className="md:w-[280px] shrink-0">
                        <div className="aspect-[4/5] rounded-[2rem] overflow-hidden relative">
                          <img 
                            src={member.image} 
                            alt={member.name} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="flex-grow flex flex-col justify-between py-2">
                        <div>
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-3xl font-black text-deep mb-2">{member.name}</h3>
                              <p className="text-sm font-bold text-muted">{member.title}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="px-4 py-1.5 bg-secondary text-[10px] font-black rounded-lg text-deep flex items-center gap-2 uppercase tracking-widest border border-border">
                                <CheckCircle2 size={12} className="text-primary" />
                                {member.status}
                              </span>
                            </div>
                          </div>

                          {/* Tags */}
                          {member.tags && (
                            <div className="flex flex-wrap gap-2 mb-8">
                              {member.tags.map(tag => (
                                <span key={tag} className="px-4 py-2 bg-secondary/50 rounded-full text-xs font-bold text-muted border border-border">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Info Grid */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12 mb-8">
                            <div className="flex items-center gap-4">
                              <MapPin size={22} className="text-primary-light" />
                              <div>
                                <p className="text-sm font-black text-deep">{member.location}</p>
                                <p className="text-[10px] font-bold text-muted uppercase tracking-widest">臨床字第 00XXX 號</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <ShieldCheck size={22} className="text-primary-light" />
                              <div>
                                <p className="text-sm font-black text-deep">{member.institution}</p>
                                <div className="flex items-center gap-2">
                                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                  <span className="text-[10px] font-black text-muted uppercase tracking-widest">Accepting Reservations</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-wrap gap-4 pt-6 border-t border-border/50">
                          <button className="px-10 py-4 bg-deep text-white font-black rounded-xl hover:bg-primary-dark transition-all text-xs uppercase tracking-widest">
                            查看簡介
                          </button>
                          <button className="px-10 py-4 bg-white border border-border text-deep font-black rounded-xl hover:bg-secondary transition-all text-xs uppercase tracking-widest shadow-sm">
                            預約諮商
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="map"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="mb-32"
            >
              <div className="bg-white p-6 rounded-[4rem] border border-border shadow-2xl h-[700px] flex gap-6 overflow-hidden">
                {/* Map Sidebar */}
                <div className="w-[380px] flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
                  <h3 className="text-lg font-black text-deep px-2 tracking-tight">此區域共有 {filteredMembers.length} 位心理師</h3>
                  <div className="space-y-4">
                    {filteredMembers.map((member) => (
                      <div key={member.id} className="p-5 bg-ivory rounded-3xl border border-border/50 hover:border-primary/30 transition-all group cursor-pointer">
                        <div className="flex items-center gap-4 mb-4">
                          <img src={member.image} className="w-16 h-16 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all shadow-sm" alt={member.name} />
                          <div>
                            <h4 className="font-black text-deep leading-tight group-hover:text-primary transition-colors">{member.name}</h4>
                            <p className="text-[10px] font-bold text-muted uppercase tracking-widest mt-1">{member.title}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-black text-muted uppercase tracking-widest">
                           <Navigation size={12} className="text-primary" />
                           {member.location}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Mock Interactive Map */}
                <div className="flex-grow rounded-[3rem] bg-secondary relative overflow-hidden group">
                   <div className="absolute inset-0 opacity-50 contrast-125 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2674&auto=format&fit=crop')] bg-cover bg-center"></div>
                   
                   {/* Marker Overlay Simulation */}
                   <div className="absolute inset-0 z-10 pointer-events-none">
                      {/* Taipei Marker */}
                      <div className="absolute top-[30%] left-[45%] flex flex-col items-center gap-2 pointer-events-auto cursor-pointer group/marker">
                         <div className="px-3 py-1 bg-white rounded-lg shadow-xl text-[10px] font-black text-deep border border-border animate-bounce">
                            台北 (12位)
                         </div>
                         <div className="w-8 h-8 bg-primary rounded-full border-4 border-white shadow-2xl flex items-center justify-center text-white">
                            <MapPin size={16} />
                         </div>
                      </div>
                      
                      {/* Taichung Marker */}
                      <div className="absolute top-[50%] left-[35%] flex flex-col items-center gap-2 pointer-events-auto cursor-pointer">
                        <div className="w-8 h-8 bg-deep rounded-full border-4 border-white shadow-2xl flex items-center justify-center text-white opacity-80">
                            <MapPin size={16} />
                         </div>
                         <div className="px-3 py-1 bg-white/90 rounded-lg shadow-xl text-[10px] font-black text-deep border border-border">
                            台中 (5位)
                         </div>
                      </div>

                      {/* Kaohsiung Marker */}
                      <div className="absolute top-[75%] left-[30%] flex flex-col items-center gap-2 pointer-events-auto cursor-pointer">
                         <div className="w-8 h-8 bg-deep rounded-full border-4 border-white shadow-2xl flex items-center justify-center text-white opacity-80">
                            <MapPin size={16} />
                         </div>
                         <div className="px-3 py-1 bg-white/90 rounded-lg shadow-xl text-[10px] font-black text-deep border border-border">
                            高雄 (8位)
                         </div>
                      </div>
                   </div>

                   {/* Map Controls */}
                   <div className="absolute bottom-10 right-10 flex flex-col gap-2 z-20">
                      <button className="w-12 h-12 bg-white rounded-2xl shadow-xl border border-border flex items-center justify-center font-black text-xl hover:bg-slate-50 transition-all">+</button>
                      <button className="w-12 h-12 bg-white rounded-2xl shadow-xl border border-border flex items-center justify-center font-black text-xl hover:bg-slate-50 transition-all">-</button>
                   </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Level A Section */}
        <div className="mb-32">
          <div className="mb-12">
            <h2 className="text-2xl font-black text-deep mb-2 tracking-tight">LEVEL A 完訓名冊</h2>
            <p className="text-xs font-bold text-muted uppercase tracking-[0.2em]">Foundation Level Practitioners</p>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-border shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-secondary/50">
                    <th className="px-10 py-6 text-[10px] font-black text-muted uppercase tracking-[0.2em]">Practitioner 姓名</th>
                    <th className="px-10 py-6 text-[10px] font-black text-muted uppercase tracking-[0.2em]">Institution 執業機構</th>
                    <th className="px-10 py-6 text-[10px] font-black text-muted uppercase tracking-[0.2em]">Region 地區</th>
                    <th className="px-10 py-6 text-[10px] font-black text-muted uppercase tracking-[0.2em]">License Number</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {levelAMembers.map((member) => (
                    <tr key={member.id} className="group hover:bg-secondary/30 transition-colors">
                      <td className="px-10 py-8">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary">
                            <User size={20} />
                          </div>
                          <span className="font-black text-deep">{member.name}</span>
                        </div>
                      </td>
                      <td className="px-10 py-8 font-bold text-content">{member.institution}</td>
                      <td className="px-10 py-8 font-bold text-content">{member.location}</td>
                      <td className="px-10 py-8">
                        <span className="px-4 py-2 bg-secondary rounded-lg text-xs font-bold text-muted font-mono">
                          {member.licenseNumber}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Footer Section */}
      <section className="bg-deep py-40 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="mb-12 inline-block p-6 bg-white/5 backdrop-blur-xl rounded-[2.5rem] border border-white/10"
          >
            <ShieldCheck size={64} className="text-primary-light" />
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-serif font-black mb-10 max-w-4xl mx-auto leading-tight italic">
            所有心理師皆經過 EFT 專業訓練標準審核
          </h2>
          
          <p className="text-xl text-white/90 font-medium leading-relaxed max-w-3xl mx-auto mb-20 italic">
            我們嚴格審核治療師的專業背景，確保每一位在此列出的專業人員都具備處理複雜情感連結的能力。
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-32">
            <div className="text-left flex items-center gap-8">
              <span className="text-6xl font-black font-serif italic text-white/90">100%</span>
              <div className="border-l-2 border-white/20 pl-8">
                <p className="text-[10px] font-black tracking-widest text-primary-light uppercase">International</p>
                <p className="text-[10px] font-black tracking-widest text-primary-light uppercase">Certification</p>
                <p className="text-[10px] font-black tracking-widest text-primary-light uppercase">Verified</p>
              </div>
            </div>
            
            <div className="text-left flex items-center gap-8">
              <span className="text-6xl font-black font-serif italic text-white/90">24h</span>
              <div className="border-l-2 border-white/20 pl-8">
                <p className="text-[10px] font-black tracking-widest text-primary-light uppercase">Expert</p>
                <p className="text-[10px] font-black tracking-widest text-primary-light uppercase">Initial</p>
                <p className="text-[10px] font-black tracking-widest text-primary-light uppercase">Matching</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--color-primary-light)_0%,_transparent_70%)]"></div>
      </section>
    </div>
  );
}


