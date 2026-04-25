import { motion } from 'motion/react';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  ArrowRight,
  Search,
  Check,
  Play,
  ShieldCheck,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { dataService, Course } from '../lib/dataService';
import { cn } from '../lib/utils';
import { CoursePreviewModal } from '../components/CoursePreviewModal';

const COURSES_PER_PAGE = 6;

export function Courses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filter, setFilter] = useState('全部課程');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewCourse, setPreviewCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await dataService.getCourses();
        setCourses(data);
      } catch (err) {
        console.error('Failed to fetch courses:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const categories = ['全部課程', '國際認證', '督導培訓', '大眾課程'];

  const filteredCourses = courses.filter(course => {
    const matchesFilter = filter === '全部課程' || course.category === filter;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / COURSES_PER_PAGE));
  const pagedCourses = filteredCourses.slice((currentPage - 1) * COURSES_PER_PAGE, currentPage * COURSES_PER_PAGE);

  const handleFilterChange = (cat: string) => { setFilter(cat); setCurrentPage(1); };
  const handleSearch = (val: string) => { setSearchQuery(val); setCurrentPage(1); };

  return (
    <div className="bg-[#F8F9FA] min-h-screen">
      {/* Hero Section */}
      <section className="bg-deep pt-32 pb-20 relative overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 border-[40px] border-white/5 rounded-full -translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black text-white uppercase tracking-widest mb-6 border border-white/10">
              Clinical Training
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tighter">
              臨床培訓課程
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl font-medium leading-relaxed">
              提供從初階入門到進階認證的完整 EFT 培訓體系。透過國際化師資與豐富實務，培育最專業的心理諮商人才，同時也歡迎對情緒與關係感興趣的好奇領袖與大眾。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-20 z-40 bg-[#F8F9FA]/80 backdrop-blur-md py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-3 shadow-xl shadow-slate-200/50 flex flex-col md:flex-row items-center gap-4 border border-slate-100">
            {/* Category Tabs */}
            <div className="flex bg-slate-50 p-1.5 rounded-2xl w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleFilterChange(cat)}
                  className={cn(
                    "px-6 py-2.5 rounded-xl text-xs font-black transition-all uppercase tracking-widest flex-1 md:flex-none",
                    filter === cat 
                      ? "bg-white text-primary shadow-sm" 
                      : "text-slate-400 hover:text-deep"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input 
                type="text"
                placeholder="搜尋課程名稱、講師或關鍵字..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-12 pr-6 py-3.5 bg-slate-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-400 text-deep"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Course List */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">正在載入最新課程...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4 text-center">
              <p className="text-red-500 font-black text-lg">載入課程時發生錯誤</p>
              <button onClick={() => window.location.reload()} className="text-xs font-black text-primary uppercase tracking-widest hover:underline">重新整理</button>
            </div>
          ) : pagedCourses.length > 0 ? (
            pagedCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white border border-slate-100 rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col lg:flex-row"
              >
                {/* 1. Instructor Image Section - Positioned Top on Mobile, Right on Desktop */}
                <div className="lg:order-3 lg:w-72 relative h-64 sm:h-80 lg:h-auto overflow-hidden">
                   <img 
                      src={course.instructorImage || course.image} 
                      alt={course.instructor}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                      referrerPolicy="no-referrer"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/20 to-transparent"></div>
                   <div className="absolute bottom-6 left-6 right-6 lg:bottom-8 lg:left-8 lg:right-8">
                      <div className="text-white font-black text-lg mb-1">{course.instructor}</div>
                      <div className="text-white/60 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                         <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                         {course.instructorTitle}
                      </div>
                   </div>
                </div>

                {/* 2. Metadata Section - Positioned as Sub-header on Mobile, Left Sidebar on Desktop */}
                <div className="lg:order-1 lg:w-48 bg-slate-50/50 p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-slate-100 flex flex-row lg:flex-col justify-between items-center text-center gap-4">
                  <div className="flex flex-row lg:flex-col items-center justify-between w-full lg:space-y-8">
                    <div className="flex flex-col items-start lg:items-center space-y-1">
                       <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</div>
                       <div className="text-xs font-black text-deep">{course.category}</div>
                    </div>
                    
                    <div className="flex flex-row lg:flex-col items-center gap-4 lg:gap-4">
                      {course.capacity && (
                        <div className="flex flex-row lg:flex-col items-center gap-2 lg:gap-1">
                          <Users size={14} className="text-slate-300" />
                          <span className="text-[10px] font-black text-slate-500">{course.capacity}</span>
                        </div>
                      )}
                      {course.hours && (
                        <div className="flex flex-row lg:flex-col items-center gap-2 lg:gap-1">
                          <Clock size={14} className="text-slate-300" />
                          <span className="text-[10px] font-black text-slate-500">{course.hours}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="hidden lg:block pt-8 border-t border-slate-200 w-full">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">課程費用</div>
                    <div className="text-sm font-black text-primary">{course.price}</div>
                  </div>
                </div>

                {/* 3. Middle Content */}
                <div className="lg:order-2 flex-1 p-6 sm:p-8 lg:p-12">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div className={cn(
                      "inline-flex self-start px-3 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-green-100",
                      course.status === '即將開放' && "bg-orange-50 text-orange-600 border-orange-100",
                      course.status === '已額滿' && "bg-slate-50 text-slate-400 border-slate-100"
                    )}>
                      {course.status}
                    </div>
                    <div className="lg:hidden text-lg font-black text-primary">{course.price}</div>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-black text-deep mb-2 group-hover:text-primary transition-colors leading-tight">
                    {course.title}
                  </h2>
                  {course.englishTitle && (
                    <div className="text-sm font-bold text-slate-400 mb-6 font-sans italic">
                      {course.englishTitle}
                    </div>
                  )}

                  <p className="text-slate-500 text-sm leading-relaxed mb-8 max-w-2xl font-medium">
                    {course.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                     {course.features?.map((feature, i) => (
                       <div key={i} className="flex items-center gap-2 text-[11px] font-bold text-slate-600">
                         <div className="flex-shrink-0 w-4 h-4 rounded-full bg-slate-50 flex items-center justify-center">
                            <Check size={10} className="text-primary" />
                         </div>
                         <span className="line-clamp-1">{feature}</span>
                       </div>
                     ))}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 text-[11px] font-black text-slate-400 border-t border-slate-100 pt-8">
                    <div className="flex items-center gap-2">
                       <Calendar size={14} className="text-primary" />
                       <span>{course.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <MapPin size={14} className="text-primary" />
                       <span className="line-clamp-1">{course.location}</span>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-10">
                    <Link 
                      to={`/course/${course.id}`}
                      className="px-8 py-3.5 bg-deep text-white text-xs font-black rounded-xl hover:bg-primary transition-all flex items-center justify-center gap-2 uppercase tracking-widest shadow-xl shadow-deep/10 text-center"
                    >
                      了解詳情並報名
                      <ArrowRight size={14} />
                    </Link>
                    <button
                      onClick={() => setPreviewCourse(course)}
                      className="px-6 py-3.5 bg-white border border-slate-200 text-slate-500 text-xs font-black rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
                    >
                       <Play size={14} fill="currentColor" />
                       預覽簡介
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-[3rem] border border-slate-100 p-12">
               <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search size={32} className="text-slate-300" />
               </div>
               <h3 className="text-xl font-black text-deep mb-2">抱歉，找不到相關課程</h3>
               <p className="text-slate-400 font-medium">請嘗試更換關鍵字或選擇其他分類。</p>
               <button
                onClick={() => { handleFilterChange('全部課程'); handleSearch(''); }}
                className="mt-8 text-primary font-black uppercase tracking-widest text-xs flex items-center gap-2 mx-auto"
               >
                 清除所有搜尋條件
                 <ChevronRight size={14} />
               </button>
            </div>
          )}

          {/* Pagination */}
          {!loading && !error && totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-8">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-3 rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-primary hover:border-primary disabled:opacity-30 transition-all"
              >
                <ChevronLeft size={18} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className={cn(
                    'w-10 h-10 rounded-xl text-xs font-black transition-all',
                    currentPage === page
                      ? 'bg-primary text-white shadow-lg shadow-primary/20'
                      : 'bg-white border border-slate-200 text-slate-400 hover:text-primary hover:border-primary'
                  )}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-3 rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-primary hover:border-primary disabled:opacity-30 transition-all"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Course Preview Modal */}
      <CoursePreviewModal course={previewCourse} onClose={() => setPreviewCourse(null)} />

      {/* Guide Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-deep rounded-[4rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[40%] h-full bg-white/5 skew-x-12 translate-x-1/4"></div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-xs font-black mb-8 border border-white/10 uppercase tracking-widest text-slate-300">
               <ShieldCheck size={14} />
               學習路徑諮詢
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-10 tracking-tight leading-tight">
              不知道從哪裡開始？
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-16 font-medium leading-relaxed">
              我們為不同階段的學習者規劃了專屬的成長路徑。無論您是剛接觸 EFT 的新手，或是想邁向國際認證的資深治療師，都能找到最適合的方向。
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
               <Link to="/certification" className="px-10 py-4 bg-slate-100 text-deep text-xs font-black rounded-2xl hover:bg-white transition-all uppercase tracking-widest shadow-xl flex items-center gap-2">
                  探索認證路徑
                  <ArrowRight size={16} />
               </Link>
               <Link to="/contact" className="px-10 py-4 bg-primary text-white text-xs font-black rounded-2xl hover:bg-primary-dark transition-all uppercase tracking-widest shadow-xl shadow-primary/20 flex items-center gap-2">
                  諮詢選課建議
                  <ArrowRight size={16} />
               </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}


