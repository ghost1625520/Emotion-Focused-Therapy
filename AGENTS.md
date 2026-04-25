# AGENTS.md

This file provides guidance to Codex (Codex.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server at http://localhost:3000
npm run build      # Production build (TypeScript check + Vite bundle)
npm run lint       # TypeScript type check only (tsc --noEmit)
npm run preview    # Preview production build locally
```

Required environment variables (`.env.local`):
```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

## Architecture

### Tech Stack
- React 19 + TypeScript 5.8 + Vite 6
- Tailwind CSS 4 (via `@tailwindcss/vite` plugin — no `tailwind.config.js`)
- React Router 7 (file-based nested routes in `App.tsx`)
- Supabase (PostgreSQL + Auth + Storage + Realtime)
- Motion (Framer Motion v12) for animations
- Recharts for admin dashboards

### Data Layer: `src/lib/dataService.ts`
Single `DataService` class exported as a singleton `dataService`. All database access goes through this file — never call `supabase` directly from components.

Key patterns:
- Every method has a **fallback** to hardcoded `INITIAL_*` data if Supabase fails (graceful degradation for demo/offline use).
- Image uploads: `dataService.uploadImage(file)` → Supabase Storage bucket `cms/`, returns a public URL.
- `logActivity(action, module, status)` records to `audit_logs` table after significant mutations.

### Auth: `src/hooks/useAuth.ts`
- Wraps `supabase.auth` with a React hook returning `{ user, profile, loading, hasPermission, logout, refreshProfile }`.
- Roles (stored in `profiles.role`): `guest | member | professional | instructor | editor | staff | admin`.
- Permission check: `hasPermission('permissionName')` — permissions are statically mapped in `ROLE_PERMISSIONS`.
- Admin permissions requiring `loginAdmin`: `editor`, `staff`, `admin` roles.
- `manageSystemSettings` (admin only): users page, taxonomy, audit logs, system settings.
- After role changes in ManageUsers, call `refreshProfile()` if editing the current user.
- **First admin setup:** Run `UPDATE profiles SET role = 'admin' WHERE email = 'your@email.com';` in Supabase SQL Editor.

### Realtime Sync: `src/hooks/useRealtimeRefresh.ts`
```ts
useRealtimeRefresh('table_name', fetchCallback)
```
Subscribes to all `postgres_changes` on a table. Uses `callbackRef` to avoid stale closures. Always pair with the initial `useEffect` fetch. Used in all admin list pages and CMS-driven public pages.

**Table → page mapping for realtime:**
| Table | Subscribed in |
|-------|---------------|
| `pages` | Home, AboutAssociation, Milestones |
| `pages_content` | Contact, FAQ |
| `faqs` | FAQ, ManageFAQ |
| `news_items` | ManageNews, AdminDashboard |
| `courses` | ManageCourses, AdminDashboard |
| `members` | ManageMembers, AdminDashboard |
| `membership_applications` | ManageApplications, AdminDashboard |
| `audit_logs` | AdminDashboard |

### CMS / Page Builder
`ManageContent.tsx` → saves to `pages` Supabase table (column: `sections` JSON array of `PageBlock[]`).  
`PageRenderer.tsx` → renders a `DynamicPage` by iterating `page.blocks || page.sections` (both supported). Blocks are filtered (`visible !== false`) and sorted by `order`.

Public CMS pages (Home, About, Milestones) call `dataService.getPageBySlug(slug)` and subscribe to `pages` table via `useRealtimeRefresh`.

### Route Structure (`App.tsx`)
```
/admin/login              → AdminLogin (standalone)
/admin/*                  → AdminLayout (checks hasPermission('loginAdmin'), redirects to /admin/login)
  dashboard, content, taxonomy, news, courses, members,
  applications, reports, faq, newsletters, audit, users, settings

/certificates/print/:id   → CertificatePrint (standalone, no layout)
/*                        → PublicLayout (Navbar + Footer)
  /, /about, /eft-intro, /milestones, /courses, /course/:id,
  /certification, /trainers, /membership, /news, /news/:id,
  /faq, /contact, /resources, /login, /portal, /portal/*,
  /apply, /certificates, /find-therapist, ...
```

### Toasts
Use `useToastContext()` → `addToast('success' | 'error' | 'warning', 'message')` for user feedback. `ToastProvider` wraps the entire app.

### TypeScript
Many files use `// @ts-nocheck` at the top to suppress errors (legacy). New files should be typed properly. `npm run lint` runs `tsc --noEmit` against all files.

### Supabase Tables
Key tables: `profiles`, `news_items`, `courses`, `members`, `faqs`, `pages`, `pages_content`, `taxonomies`, `subscribers`, `audit_logs`, `membership_applications`, `contact_messages`, `enrollments`, `orders`.

Full schema is in `supabase_setup.sql` at the repo root. The `handle_new_user()` trigger auto-creates a `profiles` row on Supabase Auth signup with `role: 'member'`.
