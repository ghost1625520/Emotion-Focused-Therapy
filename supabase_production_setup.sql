-- Taiwan EFT Association clean Supabase setup for a new independent project.
-- Run this in a brand-new Supabase project SQL Editor with an owner/admin account.
-- It is safe to re-run on that new project: tables, policies, triggers, storage bucket, and seed rows are idempotent.

create extension if not exists "pgcrypto";
create extension if not exists "uuid-ossp";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  display_name text default '使用者',
  role text not null default 'member'
    check (role in ('guest','member','professional','instructor','editor','staff','admin')),
  membership_status text not null default 'none'
    check (membership_status in ('none','pending','active','expired')),
  phone text,
  bio text,
  photo_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.news_items (
  id text primary key default gen_random_uuid()::text,
  title text not null,
  category text not null default '活動公告',
  date text not null,
  excerpt text,
  content text,
  image text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.courses (
  id text primary key default gen_random_uuid()::text,
  title text not null,
  english_title text,
  category text not null default '認證課程',
  date text,
  location text,
  instructor text,
  instructor_title text,
  instructor_image text,
  price text,
  image text,
  status text default '報名中',
  description text,
  capacity text,
  hours text,
  features jsonb default '[]'::jsonb,
  modules jsonb default '[]'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.members (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  category text not null check (category in ('trainer','supervisor','therapist','level_a')),
  title text,
  location text,
  specialty text,
  image text,
  experience text,
  fee text,
  status text default 'active',
  bio text,
  license_number text,
  institution text,
  education text,
  experience_quote text,
  tags jsonb default '[]'::jsonb,
  social jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.faqs (
  id text primary key default gen_random_uuid()::text,
  category text not null default '一般',
  question text not null,
  answer text not null,
  "order" integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.pages (
  id text primary key,
  slug text not null unique,
  title text not null,
  status text not null default 'published' check (status in ('draft','published')),
  sections jsonb default '[]'::jsonb,
  blocks jsonb default '[]'::jsonb,
  seo jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.pages add column if not exists status text not null default 'published';
alter table public.pages add column if not exists sections jsonb default '[]'::jsonb;
alter table public.pages add column if not exists blocks jsonb default '[]'::jsonb;
alter table public.pages add column if not exists seo jsonb default '{}'::jsonb;
alter table public.pages add column if not exists created_at timestamptz default now();
alter table public.pages add column if not exists updated_at timestamptz default now();

create table if not exists public.pages_content (
  id text primary key default gen_random_uuid()::text,
  section text not null,
  key_name text not null unique,
  value_content text,
  type text default 'text',
  label text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.taxonomies (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  type text not null check (type in ('news','course','faq')),
  options jsonb default '[]'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.subscribers (
  id text primary key default gen_random_uuid()::text,
  email text not null unique,
  "joinedAt" text default to_char(now(), 'YYYY-MM-DD'),
  status text default 'active' check (status in ('active','unsubscribed')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.audit_logs (
  id text primary key default gen_random_uuid()::text,
  "user" text default 'system',
  role text default 'system',
  action text not null,
  module text default 'System',
  timestamp timestamptz default now(),
  ip text default '0.0.0.0',
  status text default 'success' check (status in ('success','warning','error'))
);

create table if not exists public.membership_applications (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  email text not null,
  phone text,
  profession text,
  institution text,
  "licenseNumber" text,
  certificate text,
  reason text,
  status text default 'pending' check (status in ('pending','approved','rejected')),
  "submittedAt" text default to_char(now(), 'YYYY-MM-DD'),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.contact_messages (
  id bigint primary key generated always as identity,
  name text,
  email text,
  subject text,
  message text,
  created_at timestamptz default now()
);

create table if not exists public.enrollments (
  id text primary key default gen_random_uuid()::text,
  user_id uuid references auth.users(id) on delete cascade,
  course_id text references public.courses(id) on delete set null,
  course_title text,
  course_image text,
  progress integer default 0 check (progress between 0 and 100),
  last_accessed text default to_char(now(), 'YYYY-MM-DD'),
  status text default 'active' check (status in ('active','completed')),
  created_at timestamptz default now()
);

create table if not exists public.orders (
  id text primary key default ('ORD-' || to_char(now(), 'YYYYMMDD') || '-' || substr(gen_random_uuid()::text, 1, 8)),
  user_id uuid references auth.users(id) on delete cascade,
  course_id text references public.courses(id) on delete set null,
  course_title text,
  amount integer default 0,
  status text default '已完成' check (status in ('已完成','待付款','已退款')),
  date text default to_char(now(), 'YYYY-MM-DD'),
  created_at timestamptz default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name, role, membership_status)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(coalesce(new.email, 'user'), '@', 1)),
    'member',
    'none'
  )
  on conflict (id) do update
    set email = excluded.email,
        updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.profile_role(target_user uuid)
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = target_user
$$;

create or replace function public.has_admin_role(allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.profile_role(auth.uid()) = any(allowed_roles), false)
$$;

alter table public.profiles enable row level security;
alter table public.news_items enable row level security;
alter table public.courses enable row level security;
alter table public.members enable row level security;
alter table public.faqs enable row level security;
alter table public.pages enable row level security;
alter table public.pages_content enable row level security;
alter table public.taxonomies enable row level security;
alter table public.subscribers enable row level security;
alter table public.audit_logs enable row level security;
alter table public.membership_applications enable row level security;
alter table public.contact_messages enable row level security;
alter table public.enrollments enable row level security;
alter table public.orders enable row level security;

do $$
declare
  existing_policy record;
begin
  for existing_policy in
    select schemaname, tablename, policyname
    from pg_policies
    where schemaname = 'public'
      and tablename in (
        'profiles','news_items','courses','members','faqs','pages','pages_content',
        'taxonomies','subscribers','audit_logs','membership_applications',
        'contact_messages','enrollments','orders'
      )
  loop
    execute format(
      'drop policy if exists %I on %I.%I',
      existing_policy.policyname,
      existing_policy.schemaname,
      existing_policy.tablename
    );
  end loop;
end;
$$;

drop policy if exists profiles_select on public.profiles;
drop policy if exists profiles_update_self on public.profiles;
drop policy if exists profiles_admin_all on public.profiles;
create policy profiles_select on public.profiles
  for select using (id = auth.uid() or public.has_admin_role(array['staff','admin']));
create policy profiles_update_self on public.profiles
  for update using (id = auth.uid())
  with check (id = auth.uid() and role = public.profile_role(auth.uid()));
create policy profiles_admin_all on public.profiles
  for all using (public.has_admin_role(array['admin']))
  with check (public.has_admin_role(array['admin']));

drop policy if exists public_read_news on public.news_items;
drop policy if exists admin_write_news on public.news_items;
create policy public_read_news on public.news_items for select using (true);
create policy admin_write_news on public.news_items for all
  using (public.has_admin_role(array['editor','staff','admin']))
  with check (public.has_admin_role(array['editor','staff','admin']));

drop policy if exists public_read_courses on public.courses;
drop policy if exists admin_write_courses on public.courses;
create policy public_read_courses on public.courses for select using (true);
create policy admin_write_courses on public.courses for all
  using (public.has_admin_role(array['staff','admin']))
  with check (public.has_admin_role(array['staff','admin']));

drop policy if exists public_read_members on public.members;
drop policy if exists admin_write_members on public.members;
create policy public_read_members on public.members for select using (true);
create policy admin_write_members on public.members for all
  using (public.has_admin_role(array['staff','admin']))
  with check (public.has_admin_role(array['staff','admin']));

drop policy if exists public_read_faqs on public.faqs;
drop policy if exists admin_write_faqs on public.faqs;
create policy public_read_faqs on public.faqs for select using (true);
create policy admin_write_faqs on public.faqs for all
  using (public.has_admin_role(array['editor','staff','admin']))
  with check (public.has_admin_role(array['editor','staff','admin']));

drop policy if exists public_read_published_pages on public.pages;
drop policy if exists admin_manage_pages on public.pages;
create policy public_read_published_pages on public.pages for select using (status = 'published');
create policy admin_manage_pages on public.pages for all
  using (public.has_admin_role(array['editor','staff','admin']))
  with check (public.has_admin_role(array['editor','staff','admin']));

drop policy if exists public_read_page_content on public.pages_content;
drop policy if exists admin_write_page_content on public.pages_content;
create policy public_read_page_content on public.pages_content for select using (true);
create policy admin_write_page_content on public.pages_content for all
  using (public.has_admin_role(array['editor','staff','admin']))
  with check (public.has_admin_role(array['editor','staff','admin']));

drop policy if exists public_read_taxonomies on public.taxonomies;
drop policy if exists admin_write_taxonomies on public.taxonomies;
create policy public_read_taxonomies on public.taxonomies for select using (true);
create policy admin_write_taxonomies on public.taxonomies for all
  using (public.has_admin_role(array['admin']))
  with check (public.has_admin_role(array['admin']));

drop policy if exists public_insert_subscribers on public.subscribers;
drop policy if exists admin_manage_subscribers on public.subscribers;
create policy public_insert_subscribers on public.subscribers for insert with check (true);
create policy admin_manage_subscribers on public.subscribers for all
  using (public.has_admin_role(array['editor','staff','admin']))
  with check (public.has_admin_role(array['editor','staff','admin']));

drop policy if exists admin_read_audit_logs on public.audit_logs;
drop policy if exists authenticated_insert_audit_logs on public.audit_logs;
create policy admin_read_audit_logs on public.audit_logs for select
  using (public.has_admin_role(array['staff','admin']));
create policy authenticated_insert_audit_logs on public.audit_logs for insert
  to authenticated with check (true);

drop policy if exists public_insert_membership_applications on public.membership_applications;
drop policy if exists admin_manage_membership_applications on public.membership_applications;
create policy public_insert_membership_applications on public.membership_applications for insert with check (true);
create policy admin_manage_membership_applications on public.membership_applications for all
  using (public.has_admin_role(array['staff','admin']))
  with check (public.has_admin_role(array['staff','admin']));

drop policy if exists public_insert_contact_messages on public.contact_messages;
drop policy if exists admin_read_contact_messages on public.contact_messages;
create policy public_insert_contact_messages on public.contact_messages for insert with check (true);
create policy admin_read_contact_messages on public.contact_messages for select
  using (public.has_admin_role(array['staff','admin']));

drop policy if exists own_or_admin_enrollments on public.enrollments;
create policy own_or_admin_enrollments on public.enrollments for all
  using (user_id = auth.uid() or public.has_admin_role(array['staff','admin']))
  with check (user_id = auth.uid() or public.has_admin_role(array['staff','admin']));

drop policy if exists own_or_admin_orders on public.orders;
create policy own_or_admin_orders on public.orders for all
  using (user_id = auth.uid() or public.has_admin_role(array['staff','admin']))
  with check (user_id = auth.uid() or public.has_admin_role(array['staff','admin']));

insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists public_read_media on storage.objects;
drop policy if exists admin_insert_media on storage.objects;
drop policy if exists admin_update_media on storage.objects;
drop policy if exists admin_delete_media on storage.objects;
create policy public_read_media on storage.objects
  for select using (bucket_id = 'media');
create policy admin_insert_media on storage.objects
  for insert with check (bucket_id = 'media' and public.has_admin_role(array['editor','staff','admin']));
create policy admin_update_media on storage.objects
  for update using (bucket_id = 'media' and public.has_admin_role(array['editor','staff','admin']))
  with check (bucket_id = 'media' and public.has_admin_role(array['editor','staff','admin']));
create policy admin_delete_media on storage.objects
  for delete using (bucket_id = 'media' and public.has_admin_role(array['editor','staff','admin']));

insert into public.taxonomies (id, name, type, options) values
('t1', '新聞分類', 'news', '[{"id":"n1","label":"活動公告","slug":"announcement","color":"#B5935B"},{"id":"n2","label":"專業資源","slug":"resources","color":"#263238"},{"id":"n3","label":"學術研究","slug":"research","color":"#607D8B"},{"id":"n4","label":"會務訊息","slug":"news","color":"#90A4AE"}]'::jsonb),
('t2', '課程分類', 'course', '[{"id":"c1","label":"認證課程","slug":"certification","color":"#B5935B"},{"id":"c2","label":"工作坊","slug":"workshop","color":"#263238"},{"id":"c3","label":"研討會","slug":"seminar","color":"#607D8B"},{"id":"c4","label":"督導團體","slug":"supervision","color":"#90A4AE"}]'::jsonb),
('t3', 'FAQ 分類', 'faq', '[{"id":"f1","label":"關於課程","slug":"course","color":"#B5935B"},{"id":"f2","label":"認證申請","slug":"certification","color":"#263238"},{"id":"f3","label":"會員權益","slug":"membership","color":"#607D8B"},{"id":"f4","label":"其他問題","slug":"other","color":"#90A4AE"}]'::jsonb)
on conflict (id) do update set options = excluded.options, name = excluded.name, type = excluded.type, updated_at = now();

insert into public.pages (id, slug, title, status, sections, seo) values
('home', '/', '首頁', 'published', '[{"id":"home-hero","type":"hero","title":"建立深層連結\n重塑依附關係","subtitle":"臺灣 EFT 治療學會致力於推廣情緒焦點治療，透過實證研究與專業培訓，協助治療師與大眾建立更安全、更親密的關係。","image":"https://picsum.photos/seed/eft-hero-new/1920/1080","buttonText":"探索專業課程","buttonLink":"/courses","visible":true,"order":0},{"id":"home-intro","type":"split","title":"什麼是情緒焦點治療 (EFT)？","content":"EFT 是一套基於依附理論的心理治療模式，強調情緒在關係重塑中的核心作用。","image":"https://picsum.photos/seed/eft-intro-home-2/800/600","layout":"left","visible":true,"order":1},{"id":"home-news","type":"news_preview","title":"最新動態","subtitle":"掌握學會最新活動與專業資訊","visible":true,"order":2}]'::jsonb, '{"title":"臺灣 EFT 治療學會","description":"推廣情緒焦點治療與 EFT 專業培訓。"}'::jsonb),
('about', '/about', '關於學會', 'published', '[{"id":"about-hero","type":"hero","title":"關於臺灣 EFT 治療學會","subtitle":"我們致力於在台灣推廣情緒焦點治療，提供專業培訓、認證路徑與社群支持。","image":"https://picsum.photos/seed/about-hero/1920/800","visible":true,"order":0},{"id":"about-values","type":"features","title":"我們的核心價值","items":[{"title":"專業培訓","desc":"提供符合國際標準的認證課程與督導。"},{"title":"學術研究","desc":"推動 EFT 在華人文化中的在地化研究。"},{"title":"社群連結","desc":"建立治療師互助網絡，共同成長。"}],"visible":true,"order":1}]'::jsonb, '{}'::jsonb),
('milestones', '/milestones', '學會大紀事', 'published', '[{"id":"milestones-hero","type":"hero","title":"學會大紀事","subtitle":"見證臺灣 EFT 治療學會的成長與重要里程碑。","image":"https://picsum.photos/seed/milestones-hero/1920/800","visible":true,"order":0},{"id":"milestones-list","type":"milestones","title":"發展歷程","items":[{"date":"2024/03","title":"學會成立十週年慶典","desc":"舉辦大型國際研討會，見證台灣 EFT 發展成果。"},{"date":"2014/10","title":"臺灣 EFT 治療學會正式創立","desc":"由多位資深心理師共同發起。"}],"visible":true,"order":1}]'::jsonb, '{}'::jsonb),
('eft-intro', '/eft-intro', '認識 EFT', 'published', '[{"id":"eft-hero","type":"hero","title":"認識情緒焦點治療 (EFT)","subtitle":"一套基於科學實證、以依附理論為核心的心理治療模式。","image":"https://picsum.photos/seed/eft-intro-hero/1920/800","visible":true,"order":0},{"id":"eft-text","type":"text","title":"什麼是 EFT？","content":"EFT 結合人本主義、系統理論與依附理論，協助個人、伴侶與家庭重塑安全連結。","layout":"center","visible":true,"order":1}]'::jsonb, '{}'::jsonb),
('certification', '/certification', '國際認證', 'published', '[{"id":"cert-hero","type":"hero","title":"國際認證路徑","subtitle":"從基礎訓練、核心技巧、專業督導到認證申請的完整藍圖。","image":"https://picsum.photos/seed/cert-hero/1920/600","visible":true,"order":0},{"id":"cert-cta","type":"cta","title":"準備好開始認證之旅了嗎？","buttonText":"瀏覽培訓課程","buttonLink":"/courses","visible":true,"order":1}]'::jsonb, '{}'::jsonb),
('resources', '/resources', '資源庫', 'published', '[{"id":"resources-banner","type":"banner","title":"專業資源庫","subtitle":"為 EFT 專業人員與大眾提供的學習資源。","image":"https://picsum.photos/seed/resources-hero/1920/600","visible":true,"order":0}]'::jsonb, '{}'::jsonb)
on conflict (id) do update
set slug = excluded.slug,
    title = excluded.title,
    status = excluded.status,
    sections = excluded.sections,
    seo = excluded.seo,
    updated_at = now();

insert into public.news_items (id, title, category, date, excerpt, content, image) values
('1', '年度國際 EFT 研討會報名啟動', '活動公告', '2026/05/15', '邀請國際培訓師探討 EFT 在多元文化背景下的應用。', '研討會將包含專題演講、工作坊與實務交流。', 'https://picsum.photos/seed/news1/800/400'),
('2', '春季 EFT 專業督導團體招募中', '會務訊息', '2026/03/01', '由資深督導帶領，針對臨床案例進行深度解析與演練。', '小班制設計，確保充分討論與回饋。', 'https://picsum.photos/seed/news3/800/400')
on conflict (id) do nothing;

insert into public.courses (id, title, english_title, category, date, location, instructor, instructor_title, instructor_image, price, capacity, hours, description, image, status, features, modules) values
('c1', 'EFT 基礎訓練課程 (Externship)', 'EFT Externship', '國際認證', '2026/05/15 - 05/18', '台北 / 線上同步', '劉婷 博士', 'EFT 國際訓練認證培訓員', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop', 'NT$ 22,000', '40 人', '28 小時', '深入理解 EFT 理論體系與核心介入技術。', 'https://picsum.photos/seed/course1/800/500', '報名中', '["國際訓練基礎階段","實務演練","案例討論"]'::jsonb, '[]'::jsonb),
('c2', '核心技術與深度介入工作坊 (Core Skills)', 'Core Skills', '國際認證', '2026/08/20 - 08/23', '台中', '郭乃文 心理師', 'EFT 認證督導', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1200&auto=format&fit=crop', 'NT$ 15,600', '24 人', '24 小時', '針對 Core Skills 進行深度操作演練。', 'https://picsum.photos/seed/course2/800/500', '即將開放', '["小班制","督導回饋","技術深化"]'::jsonb, '[]'::jsonb)
on conflict (id) do nothing;

insert into public.members (id, name, category, title, location, specialty, image, experience, fee, status, institution, license_number, tags) values
('1', '劉婷 博士', 'trainer', 'EFT 國際訓練認證培訓員', '台北市', 'EFT 伴侶治療、督導訓練、情緒調節', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop', '超過 20 年臨床諮商與培訓經驗。', '', 'active', '', '', '["Trainer","EFT"]'::jsonb),
('2', '郭乃文 心理師', 'supervisor', 'EFT 認證督導', '台中市', '婚姻諮商、情緒焦點治療、家族治療', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop', '致力於本土化實踐研究與人才培育。', '', 'active', '', '', '["Supervisor","EFT"]'::jsonb)
on conflict (id) do nothing;

insert into public.faqs (id, category, question, answer, "order") values
('faq1', '關於課程', '非心理專業背景可以參加課程嗎？', '初階培訓主要針對心理健康專業人員與相關系所研究生，部分大眾課程則開放一般民眾參與。', 1),
('faq2', '認證申請', 'EFT 國際認證需要多久？', '依個人臨床時數、督導進度與送審準備而定，通常需要循序完成基礎訓練、核心技巧與督導。', 2)
on conflict (id) do update set question = excluded.question, answer = excluded.answer, category = excluded.category, "order" = excluded."order";

insert into public.pages_content (id, section, key_name, value_content, type, label) values
('g1', '全域設定', 'site_name', '{"zh":"臺灣 EFT 治療學會","en":"Taiwan EFT Association"}', 'text', '網站名稱'),
('g2', '全域設定', 'site_tagline', '{"zh":"推廣情緒焦點治療與專業培訓","en":"Emotion-Focused Therapy Training and Community"}', 'text', '網站標語'),
('g3', '全域設定', 'site_logo', '/twEFT_logo.png', 'image', '網站 Logo')
on conflict (key_name) do update set value_content = excluded.value_content, type = excluded.type, label = excluded.label, updated_at = now();
