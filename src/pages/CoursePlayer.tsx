import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  Play,
  ArrowLeft,
  CheckCircle2,
  FileText,
  MessageSquare,
  ChevronRight,
  ChevronLeft,
  Lock,
  Clock,
} from 'lucide-react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { dataService, Course, CourseModule } from '../lib/dataService';

export function CoursePlayer() {
  const { id, moduleId } = useParams();
  const navigate = useNavigate();
  const { user, loading, isMember, hasPermission } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [currentModule, setCurrentModule] = useState<CourseModule | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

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
    let mounted = true;
    if (id) {
      dataService.getCourseById(id).then(data => {
        if (!mounted) return;
        if (data) {
          setCourse(data as Course);
          if (moduleId) {
            const mod = (data as Course).modules?.find(m => m.id === moduleId);
            setCurrentModule(mod || (data as Course).modules?.[0] || null);
          } else {
            setCurrentModule((data as Course).modules?.[0] || null);
          }
        } else {
          navigate('/portal/courses');
        }
      }).catch(err => {
        console.error(err);
        if (mounted) navigate('/portal/courses');
      });
    }
    return () => { mounted = false; };
  }, [id, moduleId, navigate]);

  if (loading || !user || !course || !currentModule) {
    return (
      <div className="min-h-screen bg-deep flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const embedUrl = useMemo(() => {
    const url = currentModule.videoUrl || '';
    if (!url) return null;
    // Already an embed URL
    if (url.includes('youtube.com/embed') || url.includes('player.vimeo.com')) return url;
    // youtu.be short link
    const shortMatch = url.match(/youtu\.be\/([^?&]+)/);
    if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
    // youtube.com/watch?v=
    const watchMatch = url.match(/[?&]v=([^&]+)/);
    if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
    // vimeo.com/ID
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
    return null;
  }, [currentModule.videoUrl]);

  const currentIndex = course.modules?.findIndex(m => m.id === currentModule.id) ?? -1;
  const prevModule = currentIndex > 0 ? course.modules?.[currentIndex - 1] : null;
  const nextModule = currentIndex < (course.modules?.length ?? 0) - 1 ? course.modules?.[currentIndex + 1] : null;

  return (
    <div className="h-screen bg-deep flex flex-col overflow-hidden">
      {/* Top Header */}
      <header className="h-16 bg-deep border-b border-white/10 flex items-center justify-between px-6 shrink-0 relative z-20">
        <div className="flex items-center gap-4">
          <Link to="/portal/courses" className="p-2 text-muted hover:text-white transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div className="h-6 w-px bg-white/10 mx-2"></div>
          <div>
            <h1 className="text-sm font-black text-white tracking-tight line-clamp-1">{course.title}</h1>
            <p className="text-[10px] text-muted font-bold uppercase tracking-widest">{currentModule.title}</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-3">
            <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-accent w-1/3"></div>
            </div>
            <span className="text-[10px] text-muted font-black uppercase tracking-widest">進度 33%</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 bg-white/5 text-white rounded-xl hover:bg-white/10 transition-all border border-white/10"
          >
            {sidebarOpen ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>
      </header>

      <div className="flex-grow flex overflow-hidden">
        {/* Main Player Area */}
        <main className="flex-grow flex flex-col overflow-y-auto bg-black relative">
          {/* Video Player */}
          <div className="aspect-video w-full bg-black">
            {embedUrl ? (
              <iframe
                key={embedUrl}
                src={embedUrl}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                title={currentModule.title}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                <Play size={64} className="text-white/20" />
                <p className="text-white/40 text-sm font-medium">此章節暫無影片內容</p>
              </div>
            )}
          </div>

          {/* Content Area */}
          <div className="p-12 md:p-20 bg-ivory flex-grow">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-12">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-primary text-white text-[10px] font-black rounded-full uppercase tracking-widest">正在觀看</span>
                    <span className="text-xs text-muted font-bold flex items-center gap-1"><Clock size={12} /> 更新於 2026-03-25</span>
                  </div>
                  <h2 className="text-4xl font-black text-deep tracking-tight">{currentModule.title}</h2>
                </div>
                <div className="flex gap-4">
                  <button className="flex flex-col items-center gap-1 text-muted hover:text-primary transition-colors">
                    <FileText size={24} />
                    <span className="text-[10px] font-black uppercase tracking-widest">講義下載</span>
                  </button>
                  <button className="flex flex-col items-center gap-1 text-muted hover:text-primary transition-colors">
                    <MessageSquare size={24} />
                    <span className="text-[10px] font-black uppercase tracking-widest">課程討論</span>
                  </button>
                </div>
              </div>

              <div className="prose prose-slate max-w-none">
                <p className="text-lg text-content leading-relaxed font-medium mb-8">
                  {currentModule.content || '本章節旨在深入探討 EFT 的核心介入技術。在觀看影片時，請特別留意治療師如何與個案的情緒共振，以及如何引導個案進入更深層的依附需求。'}
                </p>
                <div className="p-8 bg-white rounded-[2.5rem] border border-border shadow-sm mb-12">
                  <h4 className="text-sm font-black text-deep uppercase tracking-widest mb-6 flex items-center gap-2">
                    <CheckCircle2 className="text-green-500" size={18} /> 本章節學習重點
                  </h4>
                  <ul className="space-y-4">
                    {[
                      '辨識個案的次級情緒與初級情緒',
                      '建立安全的治療同盟關係',
                      '運用同理心反映技術深化情緒體驗',
                      '處理治療過程中的阻抗與防衛'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-content font-medium">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between items-center pt-12 border-t border-border mt-12">
                {prevModule ? (
                  <Link 
                    to={`/course/${id}/player/${prevModule.id}`}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 bg-white border border-border rounded-2xl flex items-center justify-center text-muted group-hover:text-primary group-hover:shadow-lg transition-all">
                      <ChevronLeft size={24} />
                    </div>
                    <div className="text-left">
                      <div className="text-[10px] font-black text-muted uppercase tracking-widest">上一個章節</div>
                      <div className="text-sm font-bold text-deep group-hover:text-primary transition-colors">{prevModule.title}</div>
                    </div>
                  </Link>
                ) : <div />}

                {nextModule ? (
                  <Link 
                    to={`/course/${id}/player/${nextModule.id}`}
                    className="flex items-center gap-4 group text-right"
                  >
                    <div className="text-right">
                      <div className="text-[10px] font-black text-muted uppercase tracking-widest">下一個章節</div>
                      <div className="text-sm font-bold text-deep group-hover:text-primary transition-colors">{nextModule.title}</div>
                    </div>
                    <div className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center group-hover:shadow-lg group-hover:shadow-primary/20 transition-all">
                      <ChevronRight size={24} />
                    </div>
                  </Link>
                ) : (
                  <button className="flex items-center gap-4 group text-right">
                    <div className="text-right">
                      <div className="text-[10px] font-black text-muted uppercase tracking-widest">已完成課程</div>
                      <div className="text-sm font-bold text-deep">恭喜您完成所有章節！</div>
                    </div>
                    <div className="w-12 h-12 bg-green-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-green-100">
                      <CheckCircle2 size={24} />
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </main>

        {/* Sidebar: Course Content List */}
        <motion.aside 
          initial={false}
          animate={{ width: sidebarOpen ? 400 : 0 }}
          className="bg-white border-l border-border overflow-hidden shrink-0 hidden lg:block"
        >
          <div className="w-[400px] h-full flex flex-col">
            <div className="p-8 border-b border-border">
              <h3 className="text-lg font-black text-deep mb-2 tracking-tight">課程內容</h3>
              <p className="text-xs text-muted font-bold uppercase tracking-widest">共 {course.modules?.length} 個章節</p>
            </div>
            <div className="flex-grow overflow-y-auto">
              {course.modules?.map((module, index) => (
                <Link 
                  key={module.id}
                  to={`/course/${id}/player/${module.id}`}
                  className={`flex items-center gap-4 p-6 border-b border-secondary/50 transition-all hover:bg-secondary ${
                    currentModule.id === module.id ? 'bg-secondary border-l-4 border-l-primary' : ''
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shrink-0 ${
                    currentModule.id === module.id ? 'bg-primary text-white' : 'bg-secondary border border-border text-muted'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="flex-grow">
                    <h4 className={`text-sm font-bold mb-1 ${currentModule.id === module.id ? 'text-primary' : 'text-deep'}`}>
                      {module.title}
                    </h4>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-muted font-bold uppercase tracking-widest flex items-center gap-1">
                        <Clock size={10} /> {module.duration}
                      </span>
                      {index < currentIndex && (
                        <span className="text-[10px] text-green-500 font-black uppercase tracking-widest flex items-center gap-1">
                          <CheckCircle2 size={10} /> 已完成
                        </span>
                      )}
                    </div>
                  </div>
                  {index > currentIndex + 2 && (
                    <Lock size={14} className="text-muted opacity-30" />
                  )}
                </Link>
              ))}
            </div>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}
