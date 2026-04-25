# 臺灣 EFT 治療學會網站

React + Vite + Supabase 的協會網站與後台管理系統，包含公開內容頁、課程、新聞、師資、會員入口、頁面編輯器與管理後台。

## 本機開發

```bash
npm install
npm run dev
```

## 上線檢查

```bash
npm run lint
npm run build
```

## 環境變數

複製 `.env.example` 並填入全新 Supabase 專案的值：

```text
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

## 全新部署

請依照 `DEPLOY_NEW_STACK.md` 建立全新的 GitHub、Supabase、Vercel 與 Cloudflare 設定。
