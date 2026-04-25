# 全新獨立部署流程

目標：建立一組全新的 GitHub repository、Vercel project、Supabase project 與 Cloudflare DNS，不沿用目前任何舊資料庫或舊 Vercel 專案。

## 1. 建立全新 Supabase

1. 到 Supabase 建立新 project。
2. 開啟 SQL Editor。
3. 執行 `supabase_production_setup.sql`。
4. 到 Project Settings > API 複製：
   - Project URL
   - anon public key
5. 到 Authentication > Users 建立第一個管理員帳號，或用前台註冊。
6. 在 SQL Editor 執行：

```sql
update public.profiles
set role = 'admin', membership_status = 'active'
where email = '你的管理員 email';
```

## 2. 建立全新 GitHub Repository

建議 repository 命名：

```text
taiwan-eft-association-web
```

不要推送 `.env`。只推送 `.env.example`。

## 3. 建立全新 Vercel Project

1. 在 Vercel 新增 Project。
2. Import 全新的 GitHub repository。
3. Framework Preset 選 `Vite`。
4. Build Command 使用：

```bash
npm run build
```

5. Output Directory 使用：

```bash
dist
```

6. 新增 Production / Preview / Development 環境變數：

```text
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

`GEMINI_API_KEY` 目前不是必要項，等 AI 功能正式啟用再加。

## 4. Cloudflare 網域

在 Vercel Project > Domains 加入正式網域後，Vercel 會提供 DNS 設定。到 Cloudflare DNS 新增：

```text
Type: CNAME
Name: www
Target: cname.vercel-dns.com
Proxy: DNS only
```

根網域可依 Vercel 指示使用 A record 或 CNAME flattening。

## 5. 上線前檢查

```bash
npm run lint
npm run build
```

必測頁面：

- `/`
- `/about`
- `/eft-intro`
- `/milestones`
- `/courses`
- `/course/c1`
- `/certification`
- `/trainers`
- `/membership`
- `/find-therapist`
- `/news`
- `/faq`
- `/contact`
- `/login`
- `/admin/login`
- `/admin/dashboard`
- `/admin/content`
- `/admin/users`

## 6. 我需要的權限

若要我直接替你完成部署，請開通或提供：

- 全新 GitHub repository 的 push 權限。
- 全新 Supabase project 的 Owner 權限，或 service role key。
- Vercel team/project 權限，或 `VERCEL_TOKEN`、`VERCEL_ORG_ID`、`VERCEL_PROJECT_ID`。
- Cloudflare DNS 編輯權限。
