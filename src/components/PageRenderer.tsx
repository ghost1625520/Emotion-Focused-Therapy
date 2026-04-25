import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ChevronRight, 
  Calendar, 
  Bell,
  CheckCircle2,
  BookOpen,
  Award,
  UserPlus,
  ShieldCheck,
  Users,
  Play
} from 'lucide-react';
import { DynamicPage, PageBlock, dataService } from '../lib/dataService';
import { cn } from '../lib/utils';

interface PageRendererProps {
  page: DynamicPage;
}

export const PageRenderer: React.FC<PageRendererProps> = ({ page }) => {
  // Support both page.blocks and page.sections to prevent crash
  const blocksToRender = (page as any).blocks || page.sections || [];
  
  const sortedBlocks = [...blocksToRender]
    .filter(b => b.visible !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  return (
    <div className="flex flex-col">
      {sortedBlocks.map((block) => (
        <BlockItem key={block.id} block={block} />
      ))}
    </div>
  );
};

const getBgClass = (color?: string) => {
  if (color?.startsWith('#')) return '';
  switch (color) {
    case 'slate': return 'bg-secondary/50';
    case 'primary': return 'bg-deep text-white';
    case 'ivory': return 'bg-ivory';
    case 'secondary': return 'bg-secondary';
    case 'white':
    default: return 'bg-white';
  }
};

const BlockItem: React.FC<{ block: PageBlock }> = ({ block }) => {
  let content: React.ReactElement | null = null;
  switch (block.type) {
    case 'hero': content = <HeroBlock block={block} />; break;
    case 'banner': content = <BannerBlock block={block} />; break;
    case 'content':
    case 'split': content = <SplitBlock block={block} />; break;
    case 'text': content = <TextBlock block={block} />; break;
    case 'image': content = <ImageBlock block={block} />; break;
    case 'news_preview': content = <NewsPreviewBlock block={block} />; break;
    case 'course_preview': content = <CoursePreviewBlock block={block} />; break;
    case 'cta': content = <CTABlock block={block} />; break;
    case 'grid': content = <GridBlock block={block} />; break;
    case 'features': content = <FeaturesBlock block={block} />; break;
    case 'faq': content = <FAQBlock block={block} />; break;
    case 'stats': content = <StatsBlock block={block} />; break;
    case 'video': content = <VideoBlock block={block} />; break;
    case 'gallery': content = <GalleryBlock block={block} />; break;
    case 'milestones': content = <MilestonesBlock block={block} />; break;
    case 'trainers_preview': content = <TrainersPreviewBlock block={block} />; break;
  }

  if (!content) return null;

  const isCustomBg = block.bgColor?.startsWith('#');
  const isCustomText = block.textColor?.startsWith('#');

  if (isCustomBg || isCustomText) {
    return (
      <div style={{
        backgroundColor: isCustomBg ? block.bgColor : undefined,
        color: isCustomText ? block.textColor : undefined,
      }}>
        {content}
      </div>
    );
  }

  return content;
};

const HeroBlock: React.FC<{ block: PageBlock }> = ({ block }) => (
  <section className={cn("relative h-[90vh] flex items-center overflow-hidden", getBgClass(block.bgColor) || "bg-deep")}>
    <div className="absolute inset-0 opacity-30">
      {block.image && (
        <img 
          src={block.image} 
          alt={block.title} 
          className="w-full h-full object-cover grayscale-[20%]"
          referrerPolicy="no-referrer"
        />
      )}
    </div>
    <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/80 to-transparent"></div>
    
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >
        <span className="inline-block py-1.5 px-4 rounded-full bg-accent text-white text-xs font-black tracking-widest uppercase mb-8 border border-accent/50 shadow-sm">
          Emotion-Focused Therapy
        </span>
        <h1 className={cn("text-5xl md:text-7xl font-bold mb-8 leading-[1.1] tracking-tight whitespace-pre-line", !block.textColor && "text-white")}>
          {block.title}
        </h1>
        <p className={cn("text-xl mb-12 leading-relaxed max-w-2xl font-medium opacity-90", !block.textColor && "text-white")}>
          {block.subtitle}
        </p>
        
        {block.buttonText && (
          <div className="flex flex-wrap gap-6">
            <Link 
              to={block.buttonLink || '#'} 
              className="px-10 py-5 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center gap-3 group"
            >
              {block.buttonText}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}
      </motion.div>
    </div>
  </section>
);

const BannerBlock: React.FC<{ block: PageBlock }> = ({ block }) => (
  <section className={cn("relative h-[40vh] flex items-center overflow-hidden", getBgClass(block.bgColor) || "bg-deep")}>
    <div className="absolute inset-0 opacity-40">
      {block.image && (
        <img 
          src={block.image} 
          alt={block.title} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      )}
    </div>
    <div className="absolute inset-0 bg-deep/60"></div>
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{block.title}</h2>
        <p className="text-lg text-white/90 font-medium">{block.subtitle}</p>
      </motion.div>
    </div>
  </section>
);

const SplitBlock: React.FC<{ block: PageBlock }> = ({ block }) => (
  <section className={cn("py-24 overflow-hidden", getBgClass(block.bgColor))}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className={cn(
        "grid grid-cols-1 lg:grid-cols-2 gap-16 items-center",
        block.layout === 'right' ? "lg:flex-row-reverse" : ""
      )}>
        <motion.div 
          initial={{ opacity: 0, x: block.layout === 'right' ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className={cn("relative", block.layout === 'right' ? "lg:order-2" : "lg:order-1")}
        >
          <div className="aspect-video lg:aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white">
            {block.image && (
              <img 
                src={block.image} 
                alt={block.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            )}
          </div>
        </motion.div>
        <motion.div
           initial={{ opacity: 0, x: block.layout === 'right' ? -50 : 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className={block.layout === 'right' ? "lg:order-1" : "lg:order-2"}
        >
          <div className="w-16 h-1 bg-accent mb-8 rounded-full"></div>
          <h2 className={cn("text-3xl md:text-4xl font-bold mb-6 leading-tight", !block.textColor && "text-deep")}>{block.title}</h2>
          <div className={cn("text-lg mb-8 leading-relaxed font-medium whitespace-pre-line", !block.textColor && "text-content")}>
            {block.content}
          </div>
          {block.buttonText && (
            <Link to={block.buttonLink || '#'} className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
              {block.buttonText} <ArrowRight size={20} />
            </Link>
          )}
        </motion.div>
      </div>
    </div>
  </section>
);

const TextBlock: React.FC<{ block: PageBlock }> = ({ block }) => (
  <section className={cn("py-20", getBgClass(block.bgColor))}>
    <div className={cn(
      "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8",
      block.layout === 'center' ? "text-center" : "text-left"
    )}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {block.title && <h2 className={cn("text-3xl font-bold mb-6", !block.textColor && "text-deep")}>{block.title}</h2>}
        {block.subtitle && <p className={cn("text-xl font-bold mb-8", !block.textColor && "text-primary")}>{block.subtitle}</p>}
        <div className={cn("text-lg leading-relaxed font-medium whitespace-pre-line", !block.textColor && "text-content")}>
          {block.content}
        </div>
      </motion.div>
    </div>
  </section>
);

const ImageBlock: React.FC<{ block: PageBlock }> = ({ block }) => (
  <section className={cn("py-12", getBgClass(block.bgColor))}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="rounded-[3rem] overflow-hidden shadow-xl"
      >
        {block.image && (
          <img 
            src={block.image} 
            alt={block.title || 'Image'} 
            className="w-full h-auto object-cover"
            referrerPolicy="no-referrer"
          />
        )}
      </motion.div>
      {block.title && <p className="mt-4 text-center text-muted text-sm font-medium italic">{block.title}</p>}
    </div>
  </section>
);

const NewsPreviewBlock: React.FC<{ block: PageBlock }> = ({ block }) => {
  const [news, setNews] = React.useState<any[]>([]);
  
  React.useEffect(() => {
    dataService.getNews().then(data => setNews(data.slice(0, 3))).catch(console.error);
  }, []);

  return (
    <section className="py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-bold text-deep mb-4">{block.title}</h2>
            <p className="text-muted font-medium">{block.subtitle}</p>
          </div>
          <Link to="/news" className="text-sm text-primary font-black hover:underline tracking-widest uppercase">View All</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item) => (
            <Link key={item.id} to="/news" className="group bg-white p-8 rounded-[2.5rem] border border-border hover:border-accent hover:shadow-2xl transition-all">
              <div className="flex gap-4 items-center mb-6">
                <div className="w-12 h-12 bg-secondary rounded-xl flex flex-col items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="text-[10px] font-black uppercase">{item.date?.split('/')[1]}月</span>
                  <span className="text-lg font-black">{item.date?.split('/')[2]}</span>
                </div>
                <span className="px-3 py-1 bg-accent/10 text-accent text-[10px] font-black rounded-full uppercase tracking-tighter">
                  {item.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-deep group-hover:text-primary transition-colors line-clamp-2 mb-4 leading-tight">
                {item.title}
              </h3>
              <p className="text-content text-sm line-clamp-2 mb-6 font-medium">
                {item.excerpt}
              </p>
              <div className="flex items-center gap-2 text-primary font-black text-sm">
                閱讀更多 <ChevronRight size={16} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const CoursePreviewBlock: React.FC<{ block: PageBlock }> = ({ block }) => {
  const [courses, setCourses] = React.useState<any[]>([]);

  React.useEffect(() => {
    dataService.getCourses().then(data => setCourses(data.slice(0, 2))).catch(console.error);
  }, []);

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-bold text-deep mb-4">{block.title}</h2>
            <p className="text-muted font-medium">{block.subtitle}</p>
          </div>
          <Link to="/courses" className="text-sm text-primary font-black hover:underline tracking-widest uppercase">All Courses</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {courses.map((course) => (
            <div key={course.id} className="p-10 bg-secondary rounded-[3rem] border border-border hover:border-accent hover:shadow-2xl transition-all group">
              <div className="flex justify-between items-start mb-8">
                <span className={cn(
                  "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest",
                  course.status === '報名中' ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                )}>
                  {course.status}
                </span>
                <span className="text-xl font-black text-primary">{course.price}</span>
              </div>
              <h3 className="text-2xl font-bold text-deep mb-6 group-hover:text-primary transition-colors leading-tight">{course.title}</h3>
              <div className="flex items-center gap-3 text-muted text-sm mb-10 font-medium">
                <Calendar size={18} className="text-accent" />
                <span>{course.date}</span>
              </div>
              <Link to={`/course/${course.id}`} className="w-full py-5 bg-white text-deep font-black rounded-2xl hover:bg-accent hover:text-white transition-all flex items-center justify-center gap-2 shadow-sm">
                了解課程詳情 <ChevronRight size={20} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTABlock: React.FC<{ block: PageBlock }> = ({ block }) => (
  <section className="py-32 bg-secondary relative overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
    </div>
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
      <div className="w-24 h-24 bg-accent text-white rounded-[2.5rem] flex items-center justify-center mx-auto mb-12 shadow-2xl rotate-3">
        <Bell size={44} />
      </div>
      <h2 className="text-5xl font-bold text-deep mb-8 tracking-tight">{block.title}</h2>
      <p className="text-xl text-content mb-12 font-medium max-w-3xl mx-auto leading-relaxed">
        {block.subtitle}
      </p>
      {block.buttonText && (
        <div className="flex flex-wrap justify-center gap-6">
          <Link 
            to={block.buttonLink || '#'} 
            className="px-12 py-6 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark hover:shadow-2xl hover:-translate-y-1 transition-all text-lg"
          >
            {block.buttonText}
          </Link>
        </div>
      )}
    </div>
  </section>
);

const GridBlock: React.FC<{ block: PageBlock }> = ({ block }) => (
  <section className={cn("py-32", getBgClass(block.bgColor))}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20">
        <h2 className={cn("text-4xl font-bold mb-6", block.bgColor === 'primary' ? "text-white" : "text-deep")}>{block.title}</h2>
        <p className={cn("text-lg max-w-2xl mx-auto font-medium", block.bgColor === 'primary' ? "text-white/90" : "text-muted")}>{block.subtitle}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {block.items?.map((item, i) => (
          <div key={i} className={cn("p-10 rounded-[3rem] border transition-all flex flex-col items-center text-center", block.bgColor === 'primary' ? "bg-white/10 border-white/10 hover:bg-white/20" : "bg-white border-border hover:border-accent hover:shadow-xl")}>
            <div className="w-16 h-16 bg-secondary text-primary rounded-2xl flex items-center justify-center mb-8 shadow-inner">
              <CheckCircle2 size={32} />
            </div>
            <h3 className={cn("text-xl font-bold mb-4", block.bgColor === 'primary' ? "text-white" : "text-deep")}>{item.title}</h3>
            <p className={cn("font-medium leading-relaxed text-sm", block.bgColor === 'primary' ? "text-white/80" : "text-content")}>
              {item.desc || item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FeaturesBlock: React.FC<{ block: PageBlock }> = ({ block }) => {
  const getIcon = (iconName?: string, index: number = 0) => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen size={28} />;
      case 'Award': return <Award size={28} />;
      case 'UserPlus': return <UserPlus size={28} />;
      case 'ShieldCheck': return <ShieldCheck size={28} />;
      case 'Users': return <Users size={28} />;
      default:
        return index % 3 === 0 ? <BookOpen size={28} /> : index % 3 === 1 ? <Award size={28} /> : <UserPlus size={28} />;
    }
  };

  return (
    <section className={cn("py-32", getBgClass(block.bgColor))}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className={cn("text-4xl font-bold mb-6", block.bgColor === 'primary' ? "text-white" : "text-deep")}>{block.title}</h2>
          <p className={cn("text-lg max-w-2xl mx-auto font-medium", block.bgColor === 'primary' ? "text-white/90" : "text-muted")}>{block.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {block.items?.map((item, i) => (
            <div key={i} className={cn("p-10 rounded-[3rem] border transition-all", block.bgColor === 'primary' ? "bg-white/10 border-white/10 hover:bg-white/20" : "bg-white border-border hover:border-accent hover:shadow-xl")}>
              <div className="w-14 h-14 bg-secondary text-primary rounded-2xl flex items-center justify-center mb-8">
                {getIcon(item.icon, i)}
              </div>
              <h3 className={cn("text-xl font-bold mb-4", block.bgColor === 'primary' ? "text-white" : "text-deep")}>{item.title}</h3>
              <p className={cn("font-medium leading-relaxed", block.bgColor === 'primary' ? "text-white/80" : "text-content")}>
                {item.desc || item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQBlock: React.FC<{ block: PageBlock }> = ({ block }) => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);
  return (
    <section className={cn("py-32", getBgClass(block.bgColor))}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-deep mb-6">{block.title}</h2>
          <p className="text-muted text-lg font-medium">{block.subtitle}</p>
        </div>
        <div className="space-y-4">
          {block.items?.map((item, i) => (
            <div key={i} className="bg-white rounded-3xl border border-border overflow-hidden shadow-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-secondary/20 transition-colors"
              >
                <span className="font-bold text-deep">{item.q}</span>
                <ChevronRight size={20} className={cn("text-muted transition-transform", openIndex === i ? "rotate-90 text-accent" : "")} />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-6 pt-2 text-content leading-relaxed font-medium border-t border-border">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const StatsBlock: React.FC<{ block: PageBlock }> = ({ block }) => (
  <section className={cn("py-24", getBgClass(block.bgColor))}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {block.items?.map((item, i) => (
          <div key={i} className="text-center">
            <div className="text-4xl md:text-5xl font-black text-primary mb-2">{item.value}</div>
            <div className="text-sm font-bold text-muted uppercase tracking-widest">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const VideoBlock: React.FC<{ block: PageBlock }> = ({ block }) => (
  <section className={cn("py-24", getBgClass(block.bgColor))}>
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-deep mb-4">{block.title}</h2>
        <p className="text-muted font-medium">{block.subtitle}</p>
      </div>
      <div className="aspect-video bg-black rounded-[3rem] overflow-hidden shadow-2xl relative group">
        {block.videoUrl ? (
          <iframe 
            src={block.videoUrl} 
            className="w-full h-full" 
            allowFullScreen 
            title={block.title}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/20">
            <Play size={80} />
          </div>
        )}
      </div>
    </div>
  </section>
);

const GalleryBlock: React.FC<{ block: PageBlock }> = ({ block }) => (
  <section className={cn("py-24", getBgClass(block.bgColor))}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-deep mb-4">{block.title}</h2>
        <p className="text-muted font-medium">{block.subtitle}</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {block.items?.map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 1.02 }}
            className="aspect-square rounded-3xl overflow-hidden shadow-lg border-2 border-white"
          >
            <img src={item.url} alt={item.caption || 'Gallery'} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const MilestonesBlock: React.FC<{ block: PageBlock }> = ({ block }) => (
  <section className={cn("py-32", getBgClass(block.bgColor))}>
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-24">
        <h2 className="text-4xl font-bold text-deep mb-6">{block.title}</h2>
        <p className="text-muted text-lg font-medium">{block.subtitle}</p>
      </div>
      
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-border -translate-x-1/2 hidden md:block"></div>
        
        <div className="space-y-16">
          {block.items?.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "relative flex flex-col md:flex-row items-center gap-8",
                i % 2 === 0 ? "md:flex-row-reverse" : ""
              )}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 w-5 h-5 bg-accent rounded-full -translate-x-1/2 z-10 border-4 border-white shadow-lg hidden md:block"></div>
              
              {/* Content Card */}
              <div className="w-full md:w-[45%]">
                <div className={cn(
                  "p-8 bg-white rounded-[2.5rem] border border-border shadow-sm hover:shadow-xl transition-all group",
                  i % 2 === 0 ? "md:text-right" : "md:text-left"
                )}>
                  <div className={cn(
                    "inline-block px-4 py-1.5 bg-secondary text-primary text-xs font-black rounded-full mb-4 uppercase tracking-widest",
                    i % 2 === 0 ? "md:ml-auto" : ""
                  )}>
                    {item.date}
                  </div>
                  <h3 className="text-xl font-bold text-deep mb-4 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-content text-sm leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              </div>
              
              {/* Spacer for the other side */}
              <div className="hidden md:block md:w-[45%]"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const TrainersPreviewBlock: React.FC<{ block: PageBlock }> = ({ block }) => {
  const [trainers, setTrainers] = React.useState<any[]>([]);

  React.useEffect(() => {
    dataService.getMembers()
      .then(data => setTrainers(data.filter(m => m.category === 'trainer').slice(0, 4)))
      .catch(console.error);
  }, []);

  return (
    <section className={cn("py-32", getBgClass(block.bgColor))}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-bold text-deep mb-4">{block.title}</h2>
            <p className="text-muted font-medium">{block.subtitle}</p>
          </div>
          <Link to="/trainers" className="text-sm text-primary font-black hover:underline tracking-widest uppercase">所有師資</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer) => (
            <div key={trainer.id} className="group">
              <div className="aspect-square rounded-[2.5rem] overflow-hidden mb-6 shadow-lg border-2 border-white group-hover:shadow-2xl transition-all">
                <img src={trainer.image} alt={trainer.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <h3 className="text-xl font-bold text-deep mb-1">{trainer.name}</h3>
              <p className="text-primary text-xs font-black uppercase tracking-widest mb-3">{trainer.title}</p>
              <p className="text-content text-sm line-clamp-2 font-medium">{trainer.specialty}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
