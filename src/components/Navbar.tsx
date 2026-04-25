import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, User, Layout, Search, Globe } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { dataService } from '../lib/dataService';
import { useAuth } from '../hooks/useAuth';

interface NavItem {
  name: string;
  href?: string;
  dropdown?: { name: string; href: string }[];
}

const navItems: NavItem[] = [
  { 
    name: '關於學會', 
    dropdown: [
      { name: '學會簡介', href: '/about' },
      { name: '學會大紀事', href: '/milestones' },
      { name: '聯絡我們', href: '/contact' },
      { name: '常見問題', href: '/faq' },
    ] 
  },
  { 
    name: '探索 EFT', 
    dropdown: [
      { name: 'EFT 介紹', href: '/eft-intro' },
      { name: '資源庫', href: '/resources' },
    ] 
  },
  { 
    name: '臨床培訓', 
    dropdown: [
      { name: '培訓課程', href: '/courses' },
      { name: '國際認證', href: '/certification' },
      { name: '師資陣容', href: '/trainers' },
    ] 
  },
  { name: '活動公告', href: '/news' },
  { name: '找心理師', href: '/find-therapist' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [content, setContent] = useState<Record<string, string>>({});
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [language, setLanguage] = useState<'zh' | 'en'>('zh');
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const { profile, hasPermission } = useAuth();

  useEffect(() => {
    // globalSearch logic will be implemented later, for now just clear
    if (!searchQuery) {
      setSearchResults([]);
      return;
    }
  }, [searchQuery]);

  useEffect(() => {
    let mounted = true;
    dataService.getContent().then(pageContent => {
      if (!mounted) return;
      const contentMap: Record<string, string> = {};
      pageContent.forEach((c: any) => {
        contentMap[c.key] = c.value;
      });
      setContent(contentMap);
    }).catch(console.error);

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const t = (key: string, defaultValue: string) => {
    const val = content[key] || defaultValue;
    if (val.startsWith('{') && val.endsWith('}')) {
      try {
        const langMap = JSON.parse(val);
        return langMap[language] || langMap['zh'] || val;
      } catch (e) {
        return val;
      }
    }
    return val;
  };

  const showPortal = !profile || hasPermission('loginPortal');
  const showAdmin = profile && hasPermission('loginAdmin');

  return (
    <nav className="sticky top-0 z-50 bg-deep/95 backdrop-blur-md border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo - Handles Home Link */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
                <img 
                  src={t('site_logo', '/twEFT_logo.png')} 
                  alt="Logo" 
                  className="h-8 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight text-white leading-none">{t('site_name', '臺灣EFT治療學會')}</span>
                <span className="text-[10px] text-muted font-black tracking-widest uppercase mt-1">{t('site_tagline', 'Taiwan Emotion-Focused Therapy Association')}</span>
              </div>
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden xl:flex items-center space-x-1" ref={dropdownRef}>
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                {item.dropdown ? (
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                    className={cn(
                      "flex items-center gap-1 px-4 py-2 text-xs font-black transition-all rounded-xl uppercase tracking-widest",
                      activeDropdown === item.name ? "text-accent bg-white/10" : "text-slate-300 hover:text-accent hover:bg-white/5"
                    )}
                  >
                    {item.name}
                    <ChevronDown size={14} className={cn("transition-transform duration-300", activeDropdown === item.name && "rotate-180")} />
                  </button>
                ) : (
                  <Link
                    to={item.href || '#'}
                    className="px-4 py-2 text-xs font-black text-slate-300 hover:text-accent hover:bg-white/5 rounded-xl transition-all uppercase tracking-widest"
                  >
                    {item.name}
                  </Link>
                )}

                {/* Dropdown Menu */}
                {item.dropdown && activeDropdown === item.name && (
                  <div className="absolute top-full left-0 mt-2 w-52 bg-deep border border-white/10 rounded-2xl shadow-2xl py-2 animate-in fade-in slide-in-from-top-2 overflow-hidden">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.name}
                        to={sub.href}
                        onClick={() => setActiveDropdown(null)}
                        className="block px-6 py-3 text-xs font-black text-slate-300 hover:text-accent hover:bg-white/5 transition-colors uppercase tracking-widest"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            <div className="h-6 w-px bg-white/10 mx-4"></div>

            {/* Global Search */}
            <div className="relative mr-2" ref={searchRef}>
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2.5 text-slate-400 hover:text-accent hover:bg-white/5 rounded-xl transition-all"
              >
                <Search size={18} />
              </button>
              {isSearchOpen && (
                <div className="absolute top-full right-0 mt-3 w-80 bg-deep border border-white/10 rounded-2xl shadow-2xl p-4 animate-in fade-in slide-in-from-top-2">
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={14} />
                    <input 
                      type="text" 
                      autoFocus
                      placeholder="搜尋消息、課程或心理師..." 
                      className="w-full pl-9 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="max-h-60 overflow-y-auto space-y-1">
                    {searchResults.length > 0 ? (
                      searchResults.map((res: any) => (
                        <Link 
                          key={`${res.type}-${res.id}`}
                          to={res.href}
                          onClick={() => setIsSearchOpen(false)}
                          className="flex flex-col p-3 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/5"
                        >
                          <span className="text-[9px] font-black text-accent uppercase tracking-widest mb-1">{res.type}</span>
                          <span className="text-xs font-bold text-slate-200 line-clamp-1">{res.title}</span>
                        </Link>
                      ))
                    ) : searchQuery ? (
                      <div className="text-center py-4 text-[10px] font-black text-muted uppercase tracking-widest">無搜尋結果</div>
                    ) : (
                      <div className="text-center py-4 text-[10px] font-black text-muted uppercase tracking-widest italic">輸入關鍵字開始搜尋</div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Language Switcher */}
            <button 
              onClick={() => setLanguage(l => l === 'zh' ? 'en' : 'zh')}
              className="p-2.5 text-slate-400 hover:text-accent hover:bg-white/5 rounded-xl transition-all flex items-center gap-2 mr-2"
              title="切換語言"
            >
              <Globe size={18} />
              <span className="text-[10px] font-black uppercase tracking-widest">{language === 'zh' ? 'EN' : 'ZH'}</span>
            </button>
            
            <div className="h-6 w-px bg-white/10 mr-4"></div>
            
            {showAdmin && (
              <Link
                to="/admin/dashboard"
                className="px-5 py-2 bg-white/10 text-white text-[10px] font-black rounded-xl hover:bg-white/20 transition-all border border-white/10 flex items-center gap-2 uppercase tracking-widest"
              >
                <Layout size={14} />
                Admin
              </Link>
            )}

            {showPortal && (
              <Link
                to="/portal"
                className="ml-3 px-6 py-2.5 bg-primary text-white text-xs font-black rounded-xl hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 flex items-center gap-2 uppercase tracking-widest"
              >
                <User size={16} />
                會員專區
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="xl:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-accent p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "xl:hidden absolute w-full bg-deep border-b border-white/10 transition-all duration-300 ease-in-out",
          isOpen ? "max-h-[80vh] opacity-100 overflow-y-auto" : "max-h-0 opacity-0 overflow-hidden"
        )}
      >
        <div className="px-4 pt-2 pb-6 space-y-1">
          {navItems.map((item) => (
            <div key={item.name} className="space-y-1">
              {item.dropdown ? (
                <>
                  <div className="px-3 py-4 text-xs font-black text-slate-500 uppercase tracking-widest">{item.name}</div>
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub.name}
                      to={sub.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-6 py-3 text-base font-bold text-slate-300 hover:text-accent hover:bg-white/10 rounded-lg"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </>
              ) : (
                <Link
                  to={item.href || '#'}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-bold text-slate-300 hover:text-accent hover:bg-white/10 rounded-lg"
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}
          {showAdmin && (
            <Link
              to="/admin/dashboard"
              onClick={() => setIsOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 px-3 py-5 text-base font-black text-white bg-primary rounded-2xl"
            >
              <Layout size={18} />
              管理後台
            </Link>
          )}

          {showPortal && (
            <Link
              to="/portal"
              onClick={() => setIsOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 px-3 py-5 text-base font-black text-secondary bg-accent rounded-2xl"
            >
              <User size={18} />
              會員專區
            </Link>
          )}

          <div className="pt-8 space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
              <input 
                type="text" 
                placeholder="搜尋消息、課程..." 
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none"
                onClick={(e) => {
                  e.preventDefault();
                  // For mobile, maybe just a simple search or redirect?
                  // Let's just keep it simple for now as it's a demo.
                }}
              />
            </div>
            <button 
              onClick={() => setLanguage(l => l === 'zh' ? 'en' : 'zh')}
              className="w-full flex items-center justify-between p-5 rounded-2xl bg-white/5 text-slate-300 font-black uppercase tracking-widest text-xs"
            >
              <div className="flex items-center gap-4">
                <Globe size={20} /> 切換語言
              </div>
              <span className="text-accent">{language === 'zh' ? 'ENGLISH' : '繁體中文'}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
