import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Calendar, MapPin, Clock, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Course } from '../lib/dataService';

interface CoursePreviewModalProps {
  course: Course | null;
  onClose: () => void;
}

export function CoursePreviewModal({ course, onClose }: CoursePreviewModalProps) {
  if (!course) return null;

  return (
    <AnimatePresence>
      {course && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-deep/70 backdrop-blur-sm z-[1000]"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-[1001] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto pointer-events-auto"
              onClick={e => e.stopPropagation()}
            >
              {/* Header image */}
              <div className="relative h-56 overflow-hidden rounded-t-[2.5rem]">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/80 to-transparent" />
                <button
                  onClick={onClose}
                  className="absolute top-5 right-5 w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-white/40 transition-all"
                  aria-label="關閉"
                >
                  <X size={18} />
                </button>
                <div className="absolute bottom-6 left-8 right-8">
                  <span className="inline-block px-3 py-1 bg-primary text-white text-[10px] font-black rounded-full uppercase tracking-widest mb-2">
                    {course.category}
                  </span>
                  <h2 className="text-2xl font-black text-white leading-tight">{course.title}</h2>
                  {course.englishTitle && (
                    <p className="text-white/70 text-sm italic mt-1">{course.englishTitle}</p>
                  )}
                </div>
              </div>

              {/* Body */}
              <div className="p-8 space-y-6">
                {/* Meta info */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {course.date && (
                    <div className="flex flex-col items-center gap-1 p-3 bg-secondary rounded-2xl text-center">
                      <Calendar size={16} className="text-primary" />
                      <span className="text-[10px] font-black text-muted uppercase tracking-widest">日期</span>
                      <span className="text-xs font-bold text-deep">{course.date}</span>
                    </div>
                  )}
                  {course.location && (
                    <div className="flex flex-col items-center gap-1 p-3 bg-secondary rounded-2xl text-center">
                      <MapPin size={16} className="text-primary" />
                      <span className="text-[10px] font-black text-muted uppercase tracking-widest">地點</span>
                      <span className="text-xs font-bold text-deep line-clamp-1">{course.location}</span>
                    </div>
                  )}
                  {course.hours && (
                    <div className="flex flex-col items-center gap-1 p-3 bg-secondary rounded-2xl text-center">
                      <Clock size={16} className="text-primary" />
                      <span className="text-[10px] font-black text-muted uppercase tracking-widest">時數</span>
                      <span className="text-xs font-bold text-deep">{course.hours}</span>
                    </div>
                  )}
                  {course.capacity && (
                    <div className="flex flex-col items-center gap-1 p-3 bg-secondary rounded-2xl text-center">
                      <Users size={16} className="text-primary" />
                      <span className="text-[10px] font-black text-muted uppercase tracking-widest">名額</span>
                      <span className="text-xs font-bold text-deep">{course.capacity}</span>
                    </div>
                  )}
                </div>

                {/* Description */}
                <p className="text-content text-sm leading-relaxed font-medium">{course.description}</p>

                {/* Features */}
                {course.features && course.features.length > 0 && (
                  <div>
                    <h3 className="text-xs font-black text-muted uppercase tracking-widest mb-3">課程特色</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {course.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm font-medium text-deep">
                          <Check size={14} className="text-primary shrink-0 mt-0.5" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Instructor */}
                <div className="flex items-center gap-4 p-4 bg-secondary rounded-2xl">
                  {course.instructorImage && (
                    <img
                      src={course.instructorImage}
                      alt={course.instructor}
                      className="w-12 h-12 rounded-xl object-cover"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div>
                    <div className="text-[10px] font-black text-muted uppercase tracking-widest">授課講師</div>
                    <div className="font-black text-deep">{course.instructor}</div>
                    {course.instructorTitle && (
                      <div className="text-xs text-muted font-medium">{course.instructorTitle}</div>
                    )}
                  </div>
                  <div className="ml-auto text-lg font-black text-primary">{course.price}</div>
                </div>

                {/* CTA */}
                <Link
                  to={`/course/${course.id}`}
                  onClick={onClose}
                  className="flex items-center justify-center gap-2 w-full py-4 bg-deep text-white font-black rounded-2xl hover:bg-primary transition-all uppercase tracking-widest text-xs shadow-xl"
                >
                  了解詳情並報名
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
