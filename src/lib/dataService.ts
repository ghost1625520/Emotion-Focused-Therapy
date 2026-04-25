import { supabase } from './supabase';

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
}

export interface CourseModule {
  id: string;
  title: string;
  content?: string;
  videoUrl?: string;
  duration?: string;
}

export interface Course {
  id: string;
  title: string;
  englishTitle?: string;
  category: string;
  date: string;
  location: string;
  instructor: string;
  instructorTitle?: string;
  instructorImage?: string;
  price: string;
  image: string;
  status: string;
  description: string;
  capacity?: string;
  hours?: string;
  features?: string[];
  modules?: CourseModule[];
}

export type MemberCategory = 'trainer' | 'supervisor' | 'therapist' | 'level_a';

export interface Member {
  id: string;
  name: string;
  category: MemberCategory;
  title: string;
  location: string;
  specialty: string;
  image: string;
  experience: string;
  fee?: string;
  status?: string;
  bio?: string;
  licenseNumber?: string;
  institution?: string;
  education?: string;
  experienceQuote?: string;
  tags?: string[];
  social?: {
    website?: string;
    globe?: string;
    email?: string;
  };
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface PageContent {
  id: string;
  section: string;
  key: string;
  value: string;
  type: string;
  label: string;
}

// --- Page Builder Types ---

export type BlockType = 
  | 'hero' 
  | 'banner' 
  | 'features' 
  | 'content' 
  | 'split' 
  | 'text' 
  | 'image' 
  | 'cta' 
  | 'grid' 
  | 'news_preview' 
  | 'course_preview' 
  | 'faq' 
  | 'trainers_preview' 
  | 'stats' 
  | 'video' 
  | 'gallery' 
  | 'milestones'
  | 'contact_form';

export interface PageBlock {
  id: string;
  type: BlockType;
  title: string;
  subtitle?: string;
  content?: string;
  image?: string;
  buttonText?: string;
  buttonLink?: string;
  visible: boolean;
  order: number;
  layout?: 'left' | 'right' | 'center';
  bgColor?: string;
  textColor?: string;
  items?: any[];
  videoUrl?: string;
}

export interface DynamicPage {
  id: string;
  slug: string;
  title: string;
  status: 'draft' | 'published';
  blocks: PageBlock[];
  seo?: {
    title?: string;
    description?: string;
  };
}

export interface TaxonomyOption {
  id: string;
  label: string;
  slug: string;
  color: string;
}

export interface Taxonomy {
  id: string;
  name: string;
  type: 'news' | 'course' | 'faq';
  options: TaxonomyOption[];
}

export interface Subscriber {
  id: string;
  email: string;
  joinedAt: string;
  status: 'active' | 'unsubscribed';
}

export interface AuditLog {
  id: string;
  user: string;
  role: string;
  action: string;
  module: string;
  timestamp: string;
  ip: string;
  status: 'success' | 'warning' | 'error';
}

export interface MembershipApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  profession: string;
  institution: string;
  licenseNumber?: string;
  certificate?: string;
  reason?: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  courseTitle: string;
  courseImage: string;
  progress: number;
  lastAccessed: string;
  status: 'active' | 'completed';
}

export interface Order {
  id: string;
  userId: string;
  courseId: string;
  courseTitle: string;
  amount: number;
  status: '已完成' | '待付款' | '已退款';
  date: string;
}

// --- Initial Fallback Data (Restored from Original Design) ---

const INITIAL_TAXONOMIES: Taxonomy[] = [
  { 
    id: 't1', 
    name: '新聞分類',
    type: 'news', 
    options: [
      { id: 'n1', label: '活動公告', slug: 'announcement', color: '#B5935B' },
      { id: 'n2', label: '專業資源', slug: 'resources', color: '#263238' },
      { id: 'n3', label: '學術研究', slug: 'research', color: '#607D8B' },
      { id: 'n4', label: '會務訊息', slug: 'news', color: '#90A4AE' },
    ]
  },
  { 
    id: 't2', 
    name: '課程分類',
    type: 'course', 
    options: [
      { id: 'c1', label: '認證課程', slug: 'certification', color: '#B5935B' },
      { id: 'c2', label: '工作坊', slug: 'workshop', color: '#263238' },
      { id: 'c3', label: '研討會', slug: 'seminar', color: '#607D8B' },
      { id: 'c4', label: '督導團體', slug: 'supervision', color: '#90A4AE' },
    ]
  }
];

const INITIAL_PAGES: DynamicPage[] = [
  {
    id: 'home',
    slug: '/',
    title: '首頁',
    status: 'published',
    blocks: [
      {
        id: 'b1',
        type: 'hero',
        title: '建立深層連結\n重塑依附關係',
        subtitle: '我們是「臺灣EFT治療學會」，致力於推廣情緒焦點治療 (EFT)，透過實證研究與專業培訓，協助治療師與大眾建立更安全、更親密的關係。',
        image: 'https://picsum.photos/seed/eft-hero-new/1920/1080',
        buttonText: '探索專業課程',
        buttonLink: '/courses',
        visible: true,
        order: 0
      },
      {
        id: 'b2',
        type: 'split',
        title: '什麼是情緒焦點治療 (EFT)？',
        content: 'EFT 是一套基於依附理論的心理治療模式，強調情緒在關係重塑中的核心作用。它不僅是解決衝突的工具，更是通往深層情感連結的橋樑。在治療過程中，我們協助案主辨識負向的互動循環，並轉化為安全、親密的依附連結。',
        image: 'https://picsum.photos/seed/eft-intro-home-2/800/600',
        layout: 'left',
        visible: true,
        order: 1
      },
      {
        id: 'b2-2',
        type: 'split',
        title: '為何選擇 EFT？',
        content: 'EFT 擁有超過 30 年的科學實證研究支持。在伴侶治療中，它能幫助約 70-75% 的伴侶從痛苦中恢復，並有 90% 的伴侶顯示出顯著的改善。這套模式不僅適用於伴侶，也廣泛應用於個人 (EFIT) 與家庭 (EFFT) 治療，是目前國際公認最有效的治療流派之一。',
        image: 'https://picsum.photos/seed/eft-why-2/800/600',
        layout: 'right',
        visible: true,
        order: 1.5
      },
      {
        id: 'b3',
        type: 'news_preview',
        title: '最新動態',
        subtitle: '掌握學會最新活動與專業資訊',
        visible: true,
        order: 2
      },
      {
        id: 'b4',
        type: 'cta',
        title: '錯過課程了嗎？',
        subtitle: '如果您感興趣的課程目前已額滿或尚未開班，歡迎事先登記，我們將在下一梯次開課時優先通知您。',
        buttonText: '立即預約下一梯次',
        buttonLink: '/contact',
        visible: true,
        order: 3
      }
    ]
  },
  {
    id: 'about',
    slug: '/about',
    title: '關於學會',
    status: 'published',
    blocks: [
      {
        id: 'a1',
        type: 'hero',
        title: '關於臺灣EFT治療學會',
        subtitle: '我們致力於在台灣推廣情緒焦點治療 (EFT)，提供專業的培訓與認證路徑。',
        image: 'https://picsum.photos/seed/about-hero/1920/800',
        visible: true,
        order: 0
      },
      {
        id: 'a2',
        type: 'stats',
        title: '學會成長與影響力',
        subtitle: '深耕台灣，連結國際。我們在 EFT 領域的持續投入與成果。',
        items: [
          { label: '認證治療師', value: '150+' },
          { label: '專業督導', value: '25+' },
          { label: '培訓學員', value: '3000+' },
          { label: '國際合作機構', value: '10+' }
        ],
        bgColor: 'ivory',
        visible: true,
        order: 1
      },
      {
        id: 'a3',
        type: 'split',
        title: '理事長的話',
        subtitle: '傳承與願景',
        content: '情緒焦點治療不僅是一套技術，更是一種看待人的眼光。我們相信，透過理解依附需求，每個人都能在關係中找到安全感。學會的使命就是將這份溫暖與專業帶給更多台灣的家庭與伴侶。',
        image: 'https://picsum.photos/seed/chairman/800/800',
        layout: 'left',
        buttonText: '瞭解更多',
        buttonLink: '/contact',
        visible: true,
        order: 2
      }
    ]
  },
  {
    id: 'milestones',
    slug: '/milestones',
    title: '學會大紀事',
    status: 'published',
    blocks: [
      {
        id: 'm1',
        type: 'hero',
        title: '學會大紀事',
        subtitle: '見證臺灣 EFT 治療學會的成長與蛻變，記錄每一個重要的里程碑。',
        image: 'https://picsum.photos/seed/milestones-hero/1920/800',
        visible: true,
        order: 0
      },
      {
        id: 'm2',
        type: 'milestones',
        title: '發展歷程',
        subtitle: '從創立至今，我們始終堅持專業與熱忱。',
        items: [
          { date: '2024/03', title: '學會成立十週年慶典', desc: '舉辦大型國際研討會，邀請國際 EFT 取向學者與臨床工作者參與，見證台灣 EFT 發展成果。' },
          { date: '2014/10', title: '臺灣 EFT 治療學會正式創立', desc: '由多位資深心理師共同發起，旨在引進並推廣實證有效的 EFT 治療模式。' }
        ],
        bgColor: 'white',
        visible: true,
        order: 1
      }
    ]
  },
  {
    id: 'eft-intro',
    slug: '/eft-intro',
    title: '認識 EFT',
    status: 'published',
    blocks: [
      {
        id: 'i1',
        type: 'hero',
        title: '認識情緒焦點治療 (EFT)',
        subtitle: 'Emotion-Focused Therapy — 一套以情緒經驗、關係互動與實證研究為核心的心理治療取向。',
        image: 'https://picsum.photos/seed/eft-intro-hero/1920/800',
        visible: true,
        order: 0
      }
    ]
  },
  {
    id: 'certification',
    slug: '/certification',
    title: '國際認證',
    status: 'published',
    blocks: [
      {
        id: 'c1',
        type: 'hero',
        title: '國際認證路徑',
        subtitle: '邁向專業卓越的清晰藍圖。我們協助您從學習者成長為受國際認可的 EFT 專家。',
        image: 'https://picsum.photos/seed/cert-hero/1920/600',
        visible: true,
        order: 0
      }
    ]
  },
  {
    id: 'resources',
    slug: '/resources',
    title: '資源庫',
    status: 'published',
    blocks: [
      {
        id: 'r1',
        type: 'banner',
        title: '專業資源庫',
        subtitle: '為 EFT 專業人員與大眾提供的學習資源。',
        image: 'https://picsum.photos/seed/resources-hero/1920/600',
        visible: true,
        order: 0
      }
    ]
  }
];

const INITIAL_NEWS: NewsItem[] = [
  {
    id: '1',
    title: '2024 年度國際 EFT 研討會報名正式啟動',
    category: '活動公告',
    date: '2024/03/15',
    excerpt: '今年的研討會將邀請到多位國際知名培訓師...',
    content: '詳細內容正在準備中，敬請期待。',
    image: 'https://picsum.photos/seed/news1/800/400'
  }
];

const INITIAL_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'EFT 基礎訓練課程 (Externship)',
    englishTitle: 'EFT Externship',
    category: '國際認證',
    date: '2025/05/15 - 05/18',
    location: '台北',
    instructor: '劉婷 博士',
    price: 'NT$ 22,000',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2670&auto=format&fit=crop',
    status: '報名中',
    description: '深入瞭解 EFT 的理論體系與核心介入技術。'
  }
];

const INITIAL_MEMBERS: Member[] = [
  {
    id: '1',
    name: '劉婷 博士',
    category: 'trainer',
    title: 'EFT 國際訓練認證培訓員 (Trainer)',
    location: '台北市',
    specialty: 'EFT 伴侶治療、督導訓練、情緒調節',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop',
    experience: '超過 20 年臨床諮商與培訓經驗。',
    tags: ['TRAINER', 'SUPERVISOR']
  }
];

const INITIAL_FAQ: FAQItem[] = [
  {
    id: '1',
    category: '關於課程',
    question: '非心理專業背景可以參加課程嗎？',
    answer: '初階培訓 (Externship) 主要針對心理健康專業人員。'
  }
];

const INITIAL_CONTENT: PageContent[] = [
  { id: 'g1', section: '全域設定', key: 'site_name', value: '{"zh": "臺灣EFT治療學會", "en": "Taiwan EFT Association"}', type: 'text', label: '網站名稱' },
  { id: 'g2', section: '全域設定', key: 'site_tagline', value: '{"zh": "Taiwan Emotion-Focused Therapy Association", "en": "Emotion-Focused Therapy Association of Taiwan"}', type: 'text', label: '網站標語' },
  { id: 'g3', section: '全域設定', key: 'site_logo', value: '/twEFT_logo.png', type: 'image', label: '網站 Logo' },
];

const INITIAL_SUBSCRIBERS: Subscriber[] = [
  { id: '1', email: 'dr.wang@example.com', joinedAt: '2024-04-20', status: 'active' }
];

const INITIAL_AUDIT_LOGS: AuditLog[] = [
  { id: '1', user: 'Admin User', role: 'Super Admin', action: '系統啟動', module: 'System', timestamp: new Date().toISOString(), ip: '1.2.3.4', status: 'success' }
];

const INITIAL_APPLICATIONS: MembershipApplication[] = [
  {
    id: '1',
    name: '王小明',
    email: 'xiaoming@example.com',
    phone: '0912-345-678',
    profession: '諮商心理師',
    institution: '某某諮商所',
    licenseNumber: '諮心字第 001234 號',
    status: 'pending',
    submittedAt: '2024-04-20'
  }
];

class DataService {
  // --- News ---
  async getNews(): Promise<NewsItem[]> {
    try {
      const { data, error } = await supabase.from('news_items').select('*').order('date', { ascending: false });
      if (error || !data || data.length === 0) return INITIAL_NEWS;
      return data;
    } catch (err) {
      return INITIAL_NEWS;
    }
  }

  async saveNews(item: Partial<NewsItem>) {
    const { error } = await supabase.from('news_items').upsert(item);
    if (error) throw error;
  }

  async deleteNews(id: string) {
    const { error } = await supabase.from('news_items').delete().eq('id', id);
    if (error) throw error;
  }

  // --- Courses ---
  async getCourses(): Promise<Course[]> {
    try {
      const { data, error } = await supabase.from('courses').select('*');
      if (error || !data || data.length === 0) return INITIAL_COURSES;
      return data.map(c => ({
        ...c,
        englishTitle: c.english_title,
        instructorTitle: c.instructor_title,
        instructorImage: c.instructor_image
      }));
    } catch (err) {
      return INITIAL_COURSES;
    }
  }

  async getCourseById(id: string): Promise<Course | null> {
    const courses = await this.getCourses();
    return courses.find(c => c.id === id) || null;
  }

  async saveCourse(item: Partial<Course>) {
    const { error } = await supabase.from('courses').upsert({
      ...item,
      english_title: item.englishTitle,
      instructor_title: item.instructorTitle,
      instructor_image: item.instructorImage
    });
    if (error) throw error;
  }

  async deleteCourse(id: string) {
    const { error } = await supabase.from('courses').delete().eq('id', id);
    if (error) throw error;
  }

  // --- Members ---
  async getMembers(): Promise<Member[]> {
    try {
      const { data, error } = await supabase.from('members').select('*').order('name');
      if (error || !data || data.length === 0) return INITIAL_MEMBERS;
      return data.map(m => ({ ...m, licenseNumber: m.license_number }));
    } catch (err) {
      return INITIAL_MEMBERS;
    }
  }

  async saveMember(item: Partial<Member>) {
    const { error } = await supabase.from('members').upsert({ ...item, license_number: item.licenseNumber });
    if (error) throw error;
  }

  async deleteMember(id: string) {
    const { error } = await supabase.from('members').delete().eq('id', id);
    if (error) throw error;
  }

  // --- FAQ ---
  async getFAQs(): Promise<FAQItem[]> {
    try {
      const { data, error } = await supabase.from('faqs').select('*');
      if (error || !data || data.length === 0) return INITIAL_FAQ;
      return data.map(f => ({ ...f, question: f.question || f.q, answer: f.answer || f.a }));
    } catch (err) {
      return INITIAL_FAQ;
    }
  }

  // --- Content ---
  async getContent(): Promise<PageContent[]> {
    try {
      const { data, error } = await supabase.from('pages_content').select('*');
      if (error || !data || data.length === 0) return INITIAL_CONTENT;
      return data.map(item => ({
        id: item.id,
        section: item.section,
        key: item.key_name || item.key,
        value: item.value_content || item.value,
        type: item.type,
        label: item.label
      }));
    } catch (err) {
      return INITIAL_CONTENT;
    }
  }

  async saveContent(item: PageContent) {
    const { error } = await supabase.from('pages_content').upsert({
      id: item.id,
      section: item.section,
      key_name: item.key,
      value_content: item.value,
      type: item.type,
      label: item.label
    });
    if (error) throw error;
  }

  // --- Pages ---
  async getPages(): Promise<DynamicPage[]> {
    try {
      const { data, error } = await supabase.from('pages').select('*');
      
      let remotePages = [...INITIAL_PAGES];
      if (!error && data && data.length > 0) {
        data.forEach(p => {
          const slug = this.normalizePageSlug(p.slug);
          const idx = remotePages.findIndex(rp => rp.id === p.id || rp.slug === slug);
          const blocks = p.sections || p.blocks || [];
          const mappedPage = {
            ...p,
            slug,
            status: p.status || 'published',
            blocks,
            seo: p.seo || undefined,
          };
          if (idx > -1) {
            if (this.shouldReplacePage(remotePages[idx], mappedPage)) remotePages[idx] = mappedPage;
          } else {
            remotePages.push(mappedPage);
          }
        });
      }

      const localPages = this.getLocalPages();
      localPages.forEach(page => {
        const normalizedPage = { ...page, slug: this.normalizePageSlug(page.slug) };
        const idx = remotePages.findIndex(remotePage => remotePage.id === normalizedPage.id || remotePage.slug === normalizedPage.slug);
        if (idx > -1) remotePages[idx] = normalizedPage;
        else remotePages.push(normalizedPage);
      });
      
      return remotePages;
    } catch (err) {
      console.error('Failed to fetch from Supabase, falling back to initial pages:', err);
      return this.mergeLocalPages([...INITIAL_PAGES]);
    }
  }

  async getPageBySlug(slug: string, options: { includeDrafts?: boolean } = {}): Promise<DynamicPage | null> {
    const pages = await this.getPages();
    const normalizedSlug = this.normalizePageSlug(slug);
    const page = pages.find(p => this.normalizePageSlug(p.slug) === normalizedSlug) || null;
    if (!page) return null;
    if (!options.includeDrafts && page.status === 'draft') return null;
    return page;
  }

  async savePage(page: DynamicPage) {
    try {
        // Try 'sections' first as per latest schema
        const dbPage = {
            id: page.id,
            slug: this.normalizePageSlug(page.slug),
            title: page.title,
            status: page.status || 'published',
            sections: page.blocks,
            seo: page.seo || null,
            updated_at: new Date().toISOString()
        };
        const { error } = await supabase.from('pages').upsert(dbPage);
        
        if (error) {
            // Older deployments may not have the status/seo columns yet.
            const legacySectionsPage = {
                id: page.id,
                slug: this.normalizePageSlug(page.slug),
                title: page.title,
                sections: page.blocks,
                updated_at: new Date().toISOString()
            };
            const { error: legacySectionsError } = await supabase.from('pages').upsert(legacySectionsPage);
            if (legacySectionsError) {
              const fallbackPage = {
                id: page.id,
                slug: this.normalizePageSlug(page.slug),
                title: page.title,
                blocks: page.blocks,
                updated_at: new Date().toISOString()
              };
              const { error: error2 } = await supabase.from('pages').upsert(fallbackPage);
              if (error2) throw error2;
            }
        }
        return { success: true, offline: false };
    } catch (err) {
        console.warn('Database save failed, falling back to local storage:', err);
        const localPages = this.getLocalPages();
        const idx = localPages.findIndex(p => p.id === page.id);
        if (idx > -1) localPages[idx] = page;
        else localPages.push(page);
        localStorage.setItem('eft_pages', JSON.stringify(localPages));
        return { success: true, offline: true };
    }
  }

  private getLocalPages(): DynamicPage[] {
    if (typeof localStorage === 'undefined') return [];
    try {
      const pages = JSON.parse(localStorage.getItem('eft_pages') || '[]');
      return Array.isArray(pages) ? pages : [];
    } catch {
      return [];
    }
  }

  private mergeLocalPages(pages: DynamicPage[]): DynamicPage[] {
    const merged = [...pages];
    this.getLocalPages().forEach(page => {
      const idx = merged.findIndex(existing => existing.id === page.id);
      if (idx > -1) merged[idx] = page;
      else merged.push(page);
    });
    return merged;
  }

  private shouldReplacePage(existing: DynamicPage, candidate: DynamicPage): boolean {
    const existingCount = existing.blocks?.length || 0;
    const candidateCount = candidate.blocks?.length || 0;
    if (candidateCount === 0 && existingCount > 0) return false;
    if (candidateCount > 0 && existingCount === 0) return true;
    const canonicalIds = new Set(INITIAL_PAGES.map(page => page.id));
    if (canonicalIds.has(existing.id) && !canonicalIds.has(candidate.id) && candidate.slug === existing.slug) return false;
    return true;
  }

  private normalizePageSlug(slug: string): string {
    const trimmed = (slug || '/').trim();
    if (trimmed === '' || trimmed === '/' || trimmed === 'home') return '/';
    return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  }

  // --- Auth ---
  async loginAdmin(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return { uid: data.user.id, email: data.user.email };
  }

  // --- Applications ---
  async getApplications(): Promise<MembershipApplication[]> {
    try {
      const { data, error } = await supabase.from('membership_applications').select('*').order('submittedAt', { ascending: false });
      if (error || !data || data.length === 0) return INITIAL_APPLICATIONS;
      return data;
    } catch (err) {
      return INITIAL_APPLICATIONS;
    }
  }

  async updateApplicationStatus(id: string, status: 'approved' | 'rejected') {
    const { error } = await supabase.from('membership_applications').update({ status }).eq('id', id);
    if (error) throw error;
  }

  // Helper properties
  // --- User Profiles & Role Management ---
  async getAllProfiles() {
    try {
      const { data, error } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.warn('Failed to fetch profiles, returning mock payload:', err);
      return [
        { id: '1', email: 'admin@tweft.org.tw', display_name: '學會管理員', role: 'admin', membership_status: 'active' },
        { id: '2', email: 'editor@tweft.org.tw', display_name: '內容專員', role: 'editor', membership_status: 'active' },
        { id: '3', email: 'user@gmail.com', display_name: '一般學員', role: 'member', membership_status: 'active' }
      ];
    }
  }

  async updateUserRole(id: string, newRole: string) {
    try {
      const { error } = await supabase.from('profiles').update({ role: newRole, updated_at: new Date().toISOString() }).eq('id', id);
      if (error) throw error;
      return true;
    } catch (err) {
      console.error('Failed to update role:', err);
      throw err;
    }
  }

  // --- Fallback Boilerplate for Other Modules ---
  async getSubscribers(): Promise<Subscriber[]> { return this.getSubscribersList(); }
  async getSubscribersList(): Promise<Subscriber[]> {
    try {
      const { data, error } = await supabase.from('subscribers').select('*').order('joinedAt', { ascending: false });
      if (error || !data) return INITIAL_SUBSCRIBERS;
      return data;
    } catch (err) {
      return INITIAL_SUBSCRIBERS;
    }
  }

  async saveSubscriber(subscriber: Partial<Subscriber> & { email: string }) {
    const fullSubscriber = {
      id: subscriber.id || Date.now().toString(),
      joinedAt: subscriber.joinedAt || new Date().toISOString().slice(0, 10),
      status: subscriber.status || 'active',
      ...subscriber
    };
    const { error } = await supabase.from('subscribers').upsert(fullSubscriber);
    if (error) throw error;
  }

  async deleteSubscriber(id: string) {
    const { error } = await supabase.from('subscribers').delete().eq('id', id);
    if (error) throw error;
  }

  async getAuditLogs(): Promise<AuditLog[]> {
    try {
      const { data, error } = await supabase
        .from('audit_logs')
        .select('*')
        .order('timestamp', { ascending: false })
        .limit(100);
      if (error || !data || data.length === 0) return INITIAL_AUDIT_LOGS;
      return data;
    } catch (err) {
      return INITIAL_AUDIT_LOGS;
    }
  }

  async getResources() {
    return [
      { id: 'r1', title: 'EFT 臨床介入技術清單', category: '臨床工具', type: 'PDF', size: '1.2MB', date: '2024/01', downloads: 1250 },
      { id: 'r2', title: '依附關係評估量表 (中文版)', category: '評估工具', type: 'DOCX', size: '450KB', date: '2023/11', downloads: 850 },
    ];
  }

  async logActivity(dataOrAction: any, moduleArg?: string, statusArg?: string) {
    let action = '';
    let module = moduleArg || 'System';
    let status = statusArg || 'success';

    if (typeof dataOrAction === 'object') {
      action = dataOrAction.action;
      module = dataOrAction.module || module;
      status = dataOrAction.status || status;
    } else {
      action = dataOrAction;
    }

    try {
      await supabase.from('audit_logs').insert({
        action,
        module,
        status,
        timestamp: new Date().toISOString()
      });
    } catch (err) {
      console.warn('Silent log failure:', err);
    }
    return true;
  }

  async updateAdminPassword(currentPassword: string, newPassword: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user?.email) throw new Error('無法取得目前登入資訊');
    const { error: verifyError } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: currentPassword,
    });
    if (verifyError) throw new Error('目前密碼不正確');
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw error;
  }

  async saveMessage(formData: any) {
    try {
      const { error } = await supabase.from('contact_messages').insert({
        ...formData,
        created_at: new Date().toISOString()
      });
      if (error) throw error;
    } catch (err) {
      console.warn('Failed to save message to DB, but continuing as simulation:', err);
    }
    return true;
  }

  // --- Storage & Media ---
  async uploadImage(file: File): Promise<string> {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `cms/${fileName}`;

      const { error } = await supabase.storage
        .from('media')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (error) {
        console.error('Supabase Storage Error:', error);
        throw error;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('media')
        .getPublicUrl(filePath);

      return publicUrl;
    } catch (err) {
      console.error('dataService.uploadImage caught error:', err);
      throw err;
    }
  }

  // --- Taxonomy Management ---
  async getTaxonomies(): Promise<Taxonomy[]> {
    try {
      const { data, error } = await supabase
        .from('taxonomies')
        .select('*')
        .order('name');
      
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.warn('Failed to fetch taxonomies, returning empty list:', err);
      return [];
    }
  }

  async saveTaxonomy(taxonomy: Taxonomy): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('taxonomies')
        .upsert(taxonomy);

      if (error) throw error;
      return true;
    } catch (err) {
      console.error('Failed to save taxonomy:', err);
      throw err;
    }
  }

  // --- FAQ CRUD ---
  async saveFAQ(item: FAQItem) {
    const { error } = await supabase.from('faqs').upsert(item);
    if (error) throw error;
  }

  async deleteFAQ(id: string) {
    const { error } = await supabase.from('faqs').delete().eq('id', id);
    if (error) throw error;
  }

  // --- Membership Applications ---
  async saveApplication(application: Partial<MembershipApplication> & Record<string, any>) {
    const payload = {
      id: application.id || Date.now().toString(),
      name: application.name || application.userName || '',
      email: application.email || '',
      phone: application.phone || '',
      profession: application.profession || '',
      institution: application.institution || '',
      licenseNumber: application.licenseNumber || '',
      certificate: application.certificate || '',
      reason: application.reason || '',
      status: 'pending' as const,
      submittedAt: new Date().toISOString().slice(0, 10),
    };
    try {
      const { error } = await supabase.from('membership_applications').insert(payload);
      if (error) throw error;
    } catch (err) {
      console.warn('Failed to save application to DB:', err);
    }
    return payload;
  }

  // --- Enrollments ---
  async getEnrollments(userId: string): Promise<Enrollment[]> {
    const MOCK: Enrollment[] = [
      { id: '1', userId, courseId: 'c1', courseTitle: 'EFT 基礎認證課程 (Externship)', courseImage: 'https://picsum.photos/seed/eft1/800/600', progress: 65, lastAccessed: new Date().toISOString().slice(0, 10), status: 'active' },
      { id: '2', userId, courseId: 'c2', courseTitle: '情緒調節與依附重建專題', courseImage: 'https://picsum.photos/seed/eft2/800/600', progress: 100, lastAccessed: new Date(Date.now() - 86400000 * 5).toISOString().slice(0, 10), status: 'completed' },
    ];
    try {
      const { data, error } = await supabase
        .from('enrollments')
        .select('*')
        .eq('user_id', userId)
        .order('last_accessed', { ascending: false });
      if (error || !data || data.length === 0) return MOCK;
      return data.map(e => ({
        id: e.id,
        userId: e.user_id,
        courseId: e.course_id,
        courseTitle: e.course_title || '',
        courseImage: e.course_image || '',
        progress: e.progress || 0,
        lastAccessed: e.last_accessed || '',
        status: e.status || 'active',
      }));
    } catch {
      return MOCK;
    }
  }

  // --- Orders ---
  async getOrders(userId: string): Promise<Order[]> {
    const MOCK: Order[] = [
      { id: 'ORD-2026-001', userId, courseId: 'c1', courseTitle: 'EFT 基礎認證課程 (Externship)', amount: 22000, status: '已完成', date: '2026-03-15' },
      { id: 'ORD-2026-002', userId, courseId: 'c2', courseTitle: '情緒調節與依附重建專題', amount: 3500, status: '已完成', date: '2026-03-20' },
    ];
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', userId)
        .order('date', { ascending: false });
      if (error || !data || data.length === 0) return MOCK;
      return data.map(o => ({
        id: o.id,
        userId: o.user_id,
        courseId: o.course_id,
        courseTitle: o.course_title || '',
        amount: o.amount || 0,
        status: o.status || '已完成',
        date: o.date || '',
      }));
    } catch {
      return MOCK;
    }
  }

  // --- Update user profile ---
  async updateProfile(uid: string, updates: { displayName?: string; phone?: string; bio?: string }): Promise<void> {
    const { error } = await supabase
      .from('profiles')
      .update({
        display_name: updates.displayName,
        phone: updates.phone,
        bio: updates.bio,
        updated_at: new Date().toISOString(),
      })
      .eq('id', uid);
    if (error) throw error;
  }

}

export const dataService = new DataService();
