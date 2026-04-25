import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BookOpen, ArrowLeft, Play, FileText } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { dataService, Enrollment } from '../lib/dataService';

export function MyCourses() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState<Enrollment[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!loading) {
      if (!user) { navigate('/login'); return; }
      dataService.getEnrollments(user.id).then(data => {
        setCourses(data);
        setFetching(false);
      }).catch(() => setFetching(false));
    }
  }, [user, loading, navigate]);

  if (loading || fetching) {
    return (
      <div className="min-h-screen pt-40 flex justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-24 bg-ivory min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/portal')}
          className="flex items-center gap-2 text-muted hover:text-primary font-black mb-8 transition-colors uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> 返回個人儀表板
        </button>

        <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-border">
          <div className="flex items-center gap-6 mb-12">
            <div className="w-20 h-20 bg-secondary text-primary rounded-3xl flex items-center justify-center shadow-lg shadow-primary/20">
              <BookOpen size={36} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-deep mb-2 tracking-tight">我的課程中心</h1>
              <p className="text-muted font-medium">管理您的學習進度與已購課程</p>
            </div>
          </div>

          {courses.length === 0 ? (
            <div className="py-24 text-center">
              <BookOpen size={48} className="text-border mx-auto mb-4" />
              <p className="text-muted font-black text-sm uppercase tracking-widest">尚未報名任何課程</p>
              <Link to="/courses" className="inline-flex mt-8 px-10 py-4 bg-primary text-white font-black rounded-2xl uppercase tracking-widest text-sm hover:shadow-xl transition-all">
                瀏覽課程
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {courses.map(course => (
                <motion.div
                  key={course.id}
                  whileHover={{ y: -10 }}
                  className="bg-secondary rounded-[3rem] overflow-hidden border border-border shadow-xl shadow-slate-200/50"
                >
                  <div className="relative h-64">
                    <img
                      src={course.courseImage}
                      alt={course.courseTitle}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-6 right-6">
                      <span className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg ${
                        course.status === 'completed' ? 'bg-green-500 text-white' : 'bg-primary text-white'
                      }`}>
                        {course.status === 'completed' ? '已完成' : '進行中'}
                      </span>
                    </div>
                  </div>
                  <div className="p-10">
                    <h3 className="text-2xl font-black text-deep mb-6 leading-tight h-16 line-clamp-2 tracking-tight">{course.courseTitle}</h3>

                    <div className="space-y-6 mb-10">
                      <div className="flex justify-between items-center text-[10px] font-black text-muted uppercase tracking-widest">
                        <span>學習進度</span>
                        <span className="text-primary">{course.progress}%</span>
                      </div>
                      <div className="h-3 bg-white rounded-full overflow-hidden shadow-inner border border-border">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${course.progress}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className={`h-full rounded-full ${course.status === 'completed' ? 'bg-green-500' : 'bg-primary'}`}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <Link
                        to={`/course/${course.courseId}/player`}
                        className="flex-1 py-5 bg-deep text-white font-black rounded-2xl hover:shadow-xl transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-widest"
                      >
                        <Play size={18} /> {course.status === 'completed' ? '重新觀看' : '繼續學習'}
                      </Link>
                      <button className="p-5 bg-white text-muted rounded-2xl border border-border hover:text-primary hover:shadow-xl transition-all">
                        <FileText size={20} />
                      </button>
                    </div>
                    <p className="text-[10px] text-muted font-black uppercase tracking-widest mt-6 text-center">最後觀看：{course.lastAccessed ? new Date(course.lastAccessed).toLocaleDateString('zh-TW') : '尚未觀看'}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <div className="mt-20 p-12 bg-secondary rounded-[3rem] border border-border text-center shadow-inner">
            <h3 className="text-xl font-black text-deep mb-2 tracking-tight">想探索更多專業課程？</h3>
            <p className="text-muted font-medium mb-8">我們提供多樣化的 EFT 專業培訓，協助您精進臨床實務。</p>
            <Link
              to="/courses"
              className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-white font-black rounded-2xl hover:shadow-2xl hover:shadow-primary/30 transition-all uppercase tracking-widest text-sm"
            >
              瀏覽所有課程
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
