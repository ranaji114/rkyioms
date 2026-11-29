# RKYIOMS — Ram Kumar Yadav Institute of Medical Science

A complete, responsive website and content dashboard for RKYIOMS, Khairaha, Motigarpur,
Jaisinghpur, Sultanpur (U.P.) 228141.

Built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion,
Lucide icons, Zod and Supabase.

## Quick start

```bash
npm install
cp .env.example .env.local     # then edit the values
npm run dev                    # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Type checking:

```bash
npm run typecheck
```

## GitHub Pages

Pushing to `main` deploys the public website to GitHub Pages through
`.github/workflows/deploy-pages.yml`. In the repository settings, set **Pages → Build and
deployment → Source** to **GitHub Actions**. The published URL is
`https://ranaji114.github.io/rkyioms/`.

GitHub Pages is static hosting, so the deployed site includes the public pages and bundled
content only. The admin dashboard, file uploads, and API-backed contact and admission forms need
a Node.js/Supabase host and remain available in this project for that deployment option.

## Admin dashboard

- URL: `/admin` (sign-in at `/admin/login`)
- Credentials come from `ADMIN_EMAIL` / `ADMIN_PASSWORD` in the environment when Supabase is
  not configured. Change them before deploying.
- Sessions are signed HTTP-only cookies (8-hour expiry) and are verified server-side on every
  admin page and every admin API request. Sign-in attempts are rate limited.

The dashboard manages everything shown on the public website:

| Section | What it controls |
| --- | --- |
| Homepage | Hero, key facts, about, highlights, facilities, admission steps, closing CTA |
| Institute details | Name, tagline, establishment year, affiliation, approval, PCI/BTE codes |
| Contact information | Address, phones, WhatsApp, email, office hours, map query, social links |
| Admissions | Announcement banner and the admission page content |
| Management | Manager's message and governing body members |
| Courses | Programme details, seats, fee, eligibility, curriculum, careers, publish state |
| Faculty | Teaching and non-teaching staff profiles |
| Fee structure | Fee table lines (total is computed automatically) |
| Documents | Prospectus, approval and affiliation PDFs |
| Notices | Add, edit, delete, pin notices with optional PDF attachment |
| Photo gallery | Upload/delete images with alt text and categories |
| Testimonials | Verified student testimonials (section hidden until one exists) |
| Enquiries | Admission enquiries and contact messages: status, notes, call/WhatsApp/email, delete |

All content changes appear on the public website immediately after saving.

## Data storage

Two backends are supported, selected automatically at runtime:

1. **Local (default, zero configuration)** — content is stored in `data/content.json` and
   enquiries in `data/enquiries.json`; uploads go to `public/uploads`. Ideal for development
   and single-server deployments. These paths are gitignored.
2. **Supabase** — enabled by setting `NEXT_PUBLIC_SUPABASE_URL` and
   `SUPABASE_SERVICE_ROLE_KEY`. Content is stored in `site_content`, enquiries in `enquiries`,
   and uploads in the `media` storage bucket.

### Enabling Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open the SQL editor and run [`supabase/schema.sql`](supabase/schema.sql) — it creates the
   tables, enables RLS, and creates the public `media` bucket.
3. Copy the project URL, the anon key and the service-role key into `.env.local` (see
   `.env.example`). The service-role key is used **only** in server code; it is never sent to
   the browser.
4. Add admin users in Supabase Authentication → Users, and list their email addresses in
   `ADMIN_EMAILS` so only authorised accounts can reach the dashboard.

The public website never talks to Supabase directly: all reads and writes go through
server components and route handlers. RLS denies anonymous writes to both tables.

## Security notes

- No database credentials, service-role keys or secrets are referenced in client components.
- All admin content updates are validated and sanitised server-side against the field schema in
  `src/lib/admin-schema.ts`.
- Enquiry and contact forms are validated client-side (Zod) and server-side, rate limited per IP,
  and protected by a honeypot plus a minimum completion time.
- File uploads are restricted by MIME type (JPEG/PNG/WebP/AVIF/GIF/PDF) and 8 MB size.
- Security headers (`nosniff`, frame options, referrer policy, permissions policy) are set in
  `next.config.ts`.
- `/admin` and admin APIs are `noindex` and excluded in `robots.txt`.

## SEO

- Per-page titles, descriptions, canonical URLs and Open Graph metadata.
- `sitemap.xml` and `robots.txt` are generated (`src/app/sitemap.ts`, `src/app/robots.ts`).
- Structured data: `CollegeOrUniversity`, `WebSite`, `Course`, `NewsArticle` and `ContactPage`.
- Semantic HTML, one `h1` per page, descriptive image alt text, breadcrumbs.

## Project structure

```
src/
  app/
    (site)/          public pages (home, about, courses, admissions, ...)
    admin/           dashboard pages and editors
    api/             public forms and admin endpoints
  components/
    site/            header, footer, forms, gallery, notices
    admin/           schema-driven editors, navigation, enquiry desk
    ui/              headings, buttons, reveals, page hero
    seo/             JSON-LD helper
  lib/               types, seed content, storage, auth, schemas, utils
supabase/schema.sql  database and storage setup
public/images/       campus and laboratory photography
```

## Photography

The campus, laboratory and library photographs in `public/images` are representative
placeholders. Replace them with official institute photographs from **Admin → Photo gallery**
(and the homepage hero image from **Admin → Homepage**) before publishing.

## Notes on published information

Content is seeded only from the institute's official website: establishment in 2023,
D.Pharm (2 years, 60 sanctioned seats, ₹45,000 per year), BTE Uttar Pradesh affiliation,
AICTE approval, PCI code 8105, BTE code 2529, the governing body list, published facilities and
contact details. Faculty profiles and student testimonials are intentionally empty — publish
them only after verification. Please re-verify contact numbers, email and approvals with the
institute office before the site goes live.
