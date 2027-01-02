# SlotSync v4 — IIT Gandhinagar Timetable Generator

A fast, high-contrast course schedule planner and clash resolver built for **Indian Institute of Technology Gandhinagar (IITGN)** students and faculty.

- **Live site**: `https://timetable-sable-nine.vercel.app/`
- **Stack**: React 19, TypeScript, Vite 7, Tailwind CSS v4, shadcn/ui (Radix UI), `cmdk`, Lucide React, Motion (`motion/react`), Sonner, Vitest
- **Data**: Auto-synced from the official IITGN spreadsheet via Google Apps Script + GitHub Actions into `public/data/timetable.json` (plus `courses.js` and static SEO pages `public/courses.html` & `public/sitemap.xml`).

## Key Features

- **Multi-semester support**: Switch between **Sem-II (2026–27)** and **Sem-I (2026–27)** with independent `localStorage` persistence.
- **Quick Find (`Ctrl/Cmd+K` or `/`)**: Instant keyboard-navigable command palette and sidebar search with department, level, time, minor, and HSS/BS filters.
- **Proportional timetable grid**: Multi-hour labs and custom events span their true duration, with hover ghost previews (blue dashed = fits, red dashed = clash) and watermarked `A1–P2` slots.
- **Slot Explorer**: Click any empty cell to browse clash-free electives offered in that slot.
- **Clash Detection & Resolver**: Live conflict banner with one-click alternate section swaps and elective suggestions.
- **Workload & Free Gaps**: Animated credit counter, LTPC contact-hour breakdown, daily load bar chart, free half-days, open study gaps, and consecutive-class stretch alerts.
- **Drafts & Exports**: Named drafts with credit/clash badges, lazy-loaded Desktop/Mobile/White-Paper PNG export (`html2canvas`), RFC 5545 `.ics` export (`Asia/Kolkata` + 10-min reminder), shareable URL (`?sem=&courses=`), QR code modal, and A4 landscape print stylesheet.
- **Three themes**: Dark Slate, Light, and OLED Black, respecting `prefers-reduced-motion`.
- **Hardened security**: Strict `Content-Security-Policy: script-src 'self'` (zero external JS CDNs), URL scheme validation on syllabus links, color sanitization on custom events, and safe storage parsing.

## Local Development

```bash
npm install
npm run dev        # Start Vite dev server at http://localhost:5173
npm run typecheck  # TypeScript check
npm test           # Run Vitest unit tests
npm run build      # Production build to dist/
npm run preview    # Preview built dist/ at http://localhost:4173
```

## Regenerating Timetable Data & SEO Pages

```bash
python process_timetable.py       # Emits courses.js + public/data/timetable.json
python scripts/generate_seo.py    # Emits public/courses.html + public/sitemap.xml
```

GitHub Actions (`.github/workflows/sync-timetable.yml`) runs automatically whenever `timetable_sem2.xlsx` or `timetable_sem1.xlsx` changes and every 6 hours.

## Deploying to Vercel

`vercel.json` is pre-configured with `framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`, CSP/security headers, clean URLs, and legacy `/mobile` redirects.

> **Optional cloud sync**: `src/lib/store.ts` exposes a clean `ScheduleStore` interface (`LocalStorageScheduleStore` is active by default). A Supabase or Firebase adapter can be plugged in without refactoring UI components.
