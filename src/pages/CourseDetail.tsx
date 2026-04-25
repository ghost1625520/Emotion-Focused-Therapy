import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  CheckCircle2, 
  ArrowLeft, 
  Share2, 
  Heart, 
  FileText, 
  HelpCircle,
  Play,
  Lock,
  ChevronRight
} from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { dataService, Course } from '../lib/dataService';
import { useAuth } from '../hooks/useAuth';

export function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isMember, hasPermission, loading: authLoading } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    if (id) {
      dataService.getCourseById(id).then(data => {
        if (!mounted) return;
        if (data) {
          setCourse(data as Course);
        } else {
          navigate('/courses');
        }
      }).catch(err => {
        console.error(err);
        if (mounted) navigate('/courses');
      });
    }
    return () => { mounted = false; };
  }, [id, navigate]);

  const handleAction = (action: string) => {
    setMessage(`「${action}」功能開發中，敬請期待！`);
    setTimeout(() => setMessage(null), 3000);
  };

  if (!course) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-ivory">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const isOnlineCourse = course.modules && course.modules.length > 0;
  const canAccessModules = isMember || hasPermission('loginAdmin');
  const canSubmit = hasPermission('submitWaitlist');

  return (
    <div className="pt-20 pb-24 bg-ivory">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[400px] overflow-hidden">
        <img 
          src={course.image || 'https://picsum.photos/seed/course/1200/600'} 
          alt={course.title} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
          <div className="max-w-7xl mx-auto">
            <Link to="/courses" className="inline-flex items-center gap-2 text-accent mb-6 hover:text-white transition-colors font-black uppercase tracking-widest text-xs">
              <ArrowLeft size={18} />
              返回課程列表
            </Link>
            <div className="inline-block px-3 py-1 bg-accent text-white text-[10px] font-black rounded-full mb-4 uppercase tracking-widest">
              {course.category}
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white mb-4 max-w-4xl leading-tight tracking-tight">
              {course.title}
            </h1>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {message && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 bg-secondary text-primary rounded-2xl text-center font-black border border-border"
          >
            {message}
          </motion.div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-12">
            <section>
              <h2 className="text-2xl font-black text-deep mb-6 tracking-tight">課程簡介</h2>
              <p className="text-lg text-content leading-relaxed whitespace-pre-wrap font-medium">
                {course.description}
              </p>
            </section>

            {isOnlineCourse ? (
              <section>
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-black text-deep tracking-tight">課程章節</h2>
                  {!canAccessModules && (
                    <span className="flex items-center gap-2 text-xs text-accent font-black bg-accent/10 px-4 py-2 rounded-full uppercase tracking-widest border border-accent/20">
                      <Lock size={14} /> 僅限會員觀看
                    </span>
                  )}
                </div>

                <div className="space-y-4">
                  {course.modules?.map((module, index) => (
                    <div 
                      key={module.id} 
                      className={`group border rounded-2xl transition-all ${
                        activeModule === module.id 
                          ? 'border-primary bg-secondary ring-4 ring-primary/5' 
                          : 'border-border bg-white hover:border-primary/30'
                      }`}
                    >
                      <button
                        onClick={() => canAccessModules && setActiveModule(activeModule === module.id ? null : module.id)}
                        disabled={!canAccessModules}
                        className="w-full flex items-center justify-between p-6 text-left"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black transition-colors ${
                            activeModule === module.id ? 'bg-primary text-white' : 'bg-secondary text-muted group-hover:bg-border/30'
                          }`}>
                            {index + 1}
                          </div>
                          <div>
                            <h3 className="font-black text-deep tracking-tight">{module.title}</h3>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="flex items-center gap-1 text-[10px] text-muted font-black uppercase tracking-widest">
                                <Clock size={10} /> {module.duration}
                              </span>
                              {module.videoUrl && (
                                <span className="flex items-center gap-1 text-[10px] text-primary font-black uppercase tracking-widest">
                                  <Play size={10} fill="currentColor" /> 影片
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        {canAccessModules ? (
                          <ChevronRight size={20} className={`text-muted transition-transform ${activeModule === module.id ? 'rotate-90 text-primary' : ''}`} />
                        ) : (
                          <Lock size={18} className="text-muted" />
                        )}
                      </button>

                      {activeModule === module.id && canAccessModules && (
                        <div className="px-6 pb-8 pt-2 border-t border-border">
                          {module.videoUrl && (
                            <div className="aspect-video bg-black rounded-xl mb-6 overflow-hidden shadow-lg">
                              {/* Simple Video Placeholder - in real app use YouTube/Vimeo embed */}
                              <div className="w-full h-full flex items-center justify-center text-white/20">
                                <Play size={64} />
                              </div>
                            </div>
                          )}
                          <div className="prose prose-slate max-w-none">
                            <p className="text-content leading-relaxed whitespace-pre-wrap font-medium">
                              {module.content || '本章節暫無文字內容。'}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ) : (
              <>
                <section>
                  <h2 className="text-2xl font-black text-deep mb-6 tracking-tight">課程亮點</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {['符合協會 EFT 專業訓練標準', '包含理論講授、錄影帶觀摩與實務演練', '提供專業繼續教育積分', '完成後可銜接後續認證'].map((item, i) => (
                      <div key={i} className="flex items-start gap-3 p-4 bg-secondary rounded-2xl border border-border">
                        <CheckCircle2 className="text-primary shrink-0 mt-1" size={18} />
                        <span className="text-content font-bold">{item}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="p-10 bg-deep rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[3rem]"></div>
                  <h2 className="text-2xl font-black mb-8 flex items-center gap-3 tracking-tight relative z-10">
                    <FileText className="text-accent" />
                    報名須知
                  </h2>
              <div className="space-y-6 text-white/80 leading-relaxed font-medium relative z-10">
                <p><strong className="text-white">先修要求：</strong>心理健康專業人員（諮商/臨床心理師、社工師、精神科醫師）或相關系所研究生。</p>
                <p><strong className="text-white">取消政策：</strong>開課前 30 天取消退費 90%，開課前 14 天取消退費 50%，開課前 7 天內恕不退費。</p>
                <p><strong className="text-white">證書核發：</strong>全程參與並完成演練者，將核發協會課程結業證書。</p>
              </div>
                </section>
              </>
            )}
          </div>

          {/* Sidebar / Registration Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-6">
              <div className="p-8 bg-white border border-border rounded-[3rem] shadow-2xl">
                <div className="mb-8">
                  <span className="text-[10px] font-black text-muted uppercase tracking-widest">課程費用</span>
                  <div className="text-3xl font-black text-primary mt-1">{course.price}</div>
                </div>

                <div className="space-y-6 mb-8">
                  <div className="flex items-center gap-4 text-content">
                    <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-primary shadow-sm">
                      <Calendar size={20} />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-muted">日期</div>
                      <div className="text-sm font-bold text-deep">{course.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-content">
                    <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-primary shadow-sm">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-muted">地點</div>
                      <div className="text-sm font-bold text-deep">{course.location}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-content">
                    <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-primary shadow-sm">
                      <Users size={20} />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-muted">講師</div>
                      <div className="text-sm font-bold text-deep">{course.instructor}</div>
                    </div>
                  </div>
                </div>

                {isOnlineCourse ? (
                  canAccessModules ? (
                    <div className="p-6 bg-secondary rounded-2xl border border-primary/20 text-center">
                      <p className="text-primary font-black mb-2">您已擁有此課程權限</p>
                      <p className="text-[10px] text-muted font-black uppercase tracking-widest">請從左側章節開始學習</p>
                    </div>
                  ) : (
                    <Link 
                      to="/membership"
                      className="block w-full py-5 bg-primary text-white text-center font-black rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 mb-4 uppercase tracking-widest text-xs"
                    >
                      加入會員以觀看課程
                    </Link>
                  )
                ) : (
                  <>
                    {canSubmit ? (
                      <>
                        <button 
                          onClick={() => navigate('/checkout', { state: { course } })}
                          className="w-full py-5 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 mb-4 uppercase tracking-widest text-xs"
                        >
                          立即線上報名
                        </button>
                        <button 
                          onClick={() => navigate('/waitlist', { state: { courseName: course.title } })}
                          className="w-full py-5 bg-white border border-border text-deep font-black rounded-2xl hover:bg-secondary transition-all uppercase tracking-widest text-xs"
                        >
                          加入候補名單
                        </button>
                      </>
                    ) : (
                      <div className="p-6 bg-secondary rounded-2xl border border-border text-center">
                        <p className="text-muted font-black text-sm">您目前的身分不具備報名權限</p>
                      </div>
                    )}
                  </>
                )}

                <div className="mt-8 pt-6 border-t border-border flex justify-center gap-8">
                  <button 
                    onClick={() => handleAction('收藏')}
                    className="flex flex-col items-center gap-2 text-muted hover:text-primary transition-colors"
                  >
                    <Heart size={20} />
                    <span className="text-[10px] font-black uppercase tracking-widest">收藏</span>
                  </button>
                  <button 
                    onClick={() => handleAction('分享')}
                    className="flex flex-col items-center gap-2 text-muted hover:text-primary transition-colors"
                  >
                    <Share2 size={20} />
                    <span className="text-[10px] font-black uppercase tracking-widest">分享</span>
                  </button>
                  <button 
                    onClick={() => handleAction('諮詢')}
                    className="flex flex-col items-center gap-2 text-muted hover:text-primary transition-colors"
                  >
                    <HelpCircle size={20} />
                    <span className="text-[10px] font-black uppercase tracking-widest">諮詢</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

