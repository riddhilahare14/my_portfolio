# Riddhi Lahare: Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide.
Designed as a soft-blue bento + editorial portfolio. Deploys to Vercel with zero configuration.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build + type check
```

Requires Node.js 20+.

## Customize it (no React knowledge needed)

**Everything personal is in [`portfolio-content/`](./portfolio-content/README.md).** Read that guide: it covers the resume, screenshots, GitHub links, project text, adding projects, your profile picture, the contact form and deploying.

## Pages

`/` home · `/projects` (filters) · `/projects/pictocreds` · `/projects/pictofest` · `/projects/skill-sync` · `/projects/ayutrace` · `/experience` · `/about` · `/contact`

## Project structure

```
portfolio-content/   ← YOUR content: text, links, images, resume
src/app/             ← pages, sitemap, robots, social image, contact API route
src/components/      ← reusable UI
src/lib/             ← helpers (asset lookup, GitHub fetching)
scripts/sync-assets.mjs ← copies portfolio-content/assets + resume into public/ (runs automatically)
```

## Environment variables (all optional) — see `.env.example`

`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, `GITHUB_TOKEN`
