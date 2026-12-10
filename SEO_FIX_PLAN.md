# SEO Fix Plan — paklearners.com

Source: `SEO_Audit_Report.docx` (live crawl, 10 Dec 2026, 163 URLs) + the confirmed findings list.
Branch: `main` (no push, no deploy). One commit per phase.

Legend — **Code** = fixable in this repo · **Manual** = needs owner/hosting/content action (see `MANUAL_TODO.md`).
Risk: L = low, M = medium, H = high.

Baseline commit `28378df` contains uncommitted homepage/middleware work that already existed in the
working tree before this plan started (not authored in these phases).

---

## Phase 1 — Server-side rendering

| # | URLs | Fix | Risk | Type | Status |
|---|------|-----|------|------|--------|
| 1.1 | `/` | Categories, subject sidebar, MCQs and latest-updates rendered on the server (no "Loading"); exactly one H1 (hero); all 14 FAQ answers visible in HTML + FAQPage JSON-LD that matches | M | Code || Done |
| 1.2 | `/category/[slug]` | Server page: H1, unique 2–3 sentence intro from the category name, breadcrumb (+ BreadcrumbList), first page of MCQs (question, options, answer) in HTML, `<a href="?page=N">` pagination, data cached with `revalidate` | H | Code || Done |
| 1.3 | `/category/[slug]` | Unknown slug → real 404 (`notFound()`), 0-MCQ category → `noindex,follow` | M | Code || Done |
| 1.4 | `/mcqs/[exam]`, `/past-papers/[exam]`, `/online-tests/[exam]` | Server-render the real item list (subjects/MCQ banks/tests/related) in HTML; remove developer placeholder text ("Route ready…") | M | Code || Done |
| 1.5 | sidebar on all MCQ pages | "Loading Subjects…" removed — subjects passed from server | L | Code || Done |

Phase 1 notes: category pages read `?page=N` (20 MCQs/page, self-canonical, `rel=prev/next` links, page beyond range → 404).
Visible "Correct answer: X" line added in reading mode so the answer is in the HTML text. Homepage practice set falls
back to General Knowledge while Pakistan Current Affairs has 0 published MCQs. ESLint flat config added
(`eslint.config.mjs`, `npm run lint` → `eslint src`) because `next lint` was unconfigured/interactive.
`/mcqs/fpsc` dedicated page (FpscMcqsContent) was written by a parallel tool session and is included as-is.

## Phase 2 — Indexing control

| # | URLs | Fix | Risk | Type | Status |
|---|------|-----|------|------|--------|
| 2.1 | `/sitemap.xml` | Dynamic sitemap: static pages + lowercase category pages that have MCQs + kept KPPSC test pages + blog + jobs; real `lastModified`; exclude auth, redirects, noindex, 404; split if > 5,000 | M | Code || Done |
| 2.2 | `/robots.txt` | Allow public, disallow `/login /signup /forgot-password /reset-password /admin /api`, sitemap reference | L | Code (+ redeploy = Manual) || Done |
| 2.3 | `/login /signup /forgot-password /reset-password/* /admin/*` | `noindex,follow` metadata | L | Code || Done |
| 2.4 | `/government-exams/kppsc/online-tests/*` | `noindex,follow` except assistant, section-officer, tehsildar, asp, pms, patwari, subject/{general-knowledge,pakistan-studies,current-affairs,english,kp-affairs}; noindexed ones out of sitemap; nothing deleted | L | Code || Done |
| 2.5 | `/category/Pak-Current-Affairs`, `/category/World-Current-Affairs` (any uppercase) | 301 → lowercase (middleware); internal links normalised | L | Code || Done |
| 2.6 | Duplicate categories | Data comparison → 301 or differentiate (decision table below) | M | Code || Done |
| 2.7 | `www.paklearners.com` | 301 www → non-www (middleware host check; hosting-level redirect recommended) | L | Code + Manual || Done |

Phase 2 notes:
- Root cause of the live robots.txt mismatch: a static `public/robots.txt` shadowed `app/robots.js` — removed.
- Sitemap: 98 URLs at build time (`force-static`, regenerated on every deploy). lastModified = last git commit of the
  files that render each route, blog `dateModified`, newest MCQ `updatedAt` per category, newest job for `/jobs`.
  Split threshold (5,000) not reached; the build warns if it is. `/submit` and `/category/search` are noindex and excluded.
  File is `app/sitemap.js` (project is JavaScript, so no `.ts`).
- All permanent redirects now live in `src/data/redirects.mjs` (used by next.config and the sitemap).
- `/government-exams/kppsc/past-papers` was a 100% duplicate of `/past-papers/kppsc` → 301 to `/past-papers/kppsc`, links updated.
- Top-level grouping categories (`important-category`, `most-important-and-repeated-mcqs`, …) aggregate their
  subjects' MCQs → noindex,follow and not in the sitemap.

## Phase 3 — Broken and empty pages

| # | URLs | Fix | Risk | Type | Status |
|---|------|-----|------|------|--------|
| 3.1 | `/jobs`, `/online-tests/start`, `/study-resources/books`, `/about` | Real H1 + intro + server-rendered content, canonical | M | Code || Done |
| 3.2 | `/mcqs/pakistan-studies`, `/mcqs/general-knowledge`, `/mcqs/current-affairs` | 301 → `/category/pak-study`, `/category/general-knowledge`, `/current-affairs`; unknown `/mcqs/*` → 404 | L | Code || Done |
| 3.3 | `/css-past-papers` | 301 → `/government-exams/css` | L | Code || Done |
| 3.4 | `/government-exams/{fpsc,ppsc}/online-tests` | 301 → `/online-tests/{fpsc,ppsc}` + fix source links (FpscPastPapersPillar, PpscPastPapersPillar) | L | Code || Done |
| 3.5 | All internal links | Replace links to redirecting/404 URLs with final URLs (`/fpsc-past-papers`, `/css-past-papers`, `/category/computer|urdu|pedagogy`, `/online-tests/kppsc`, …) | L | Code || Done |
| 3.6 | Footer | `href="#"` → real URLs or removed; aria-label + `rel="noopener noreferrer"` on icon/external links | L | Code || Done |

Phase 3 notes:
- `/jobs`, `/online-tests/start`, `/study-resources/books`, `/about`: server-fetched data (ISR 1 h), one H1, intro,
  BreadcrumbList, related links. The views still work client-side if the API is down at build/revalidate time.
- Also redirected: `/mcqs/pak-study`, `/government-exams/{fpsc,ppsc}/{past-papers,mcqs}` (linked or guessable, never built).
- `/category/kppsc-exams` listed 40 `/category/kppsc-*` posts that 404'd → each now links to its KPPSC online test
  (or the KPPSC tests hub when no test exists).
- Footer already had no `href="#"`; all `target="_blank"` links in the codebase carry `rel="noopener noreferrer"`.
- Custom 404 (`app/not-found.jsx`, `(site)/not-found.jsx`): "Page Not Found" title, noindex, links to main sections.
- Link check: all 198 unique internal links found on the 99 sitemap pages return 200 (no redirects, no 404s).

## Phase 4 — Metadata and schema

| # | URLs | Fix | Risk | Type | Status |
|---|------|-----|------|------|--------|
| 4.1 | All pages | Titles 30–60 chars (incl. " \| PakLearners"), descriptions 70–160, keyword first, unique, self-canonical, OG + Twitter | M | Code | |
| 4.2 | `/` | Organization + WebSite JSON-LD | L | Code | |
| 4.3 | Hubs / categories | BreadcrumbList JSON-LD | L | Code | |
| 4.4 | FAQ pages | FAQPage only where FAQ is visible and identical | L | Code | |
| 4.5 | Images | Hero alt rewritten, width/height everywhere, `priority` on hero | L | Code | |

## Phase 5 — Thin hubs and internal linking

| # | URLs | Fix | Risk | Type | Status |
|---|------|-----|------|------|--------|
| 5.1 | `/mcqs/{fpsc,ppsc,etea,nts,spsc,bpsc}`, `/past-papers/{etea,nts,spsc,bpsc}`, `/online-tests/*`, `/current-affairs/*`, `/study-resources/*`, `/mcqs`, `/past-papers`, `/online-tests` | 150–250 word intro, "How to use this section", links to exam hub / MCQs / past papers / tests / subjects, 3-question FAQ (no invented facts) | M | Code | |
| 5.2 | `/government-exams/css`, `/ots`, `/pms`, `/kppsc/eligibility`, `/kppsc/preparation` | Overview, stages, subjects, roadmap, FAQ with general safe info; factual claims listed in MANUAL_TODO | M | Code + Manual verify | |
| 5.3 | `/` | Server-rendered "Latest Updates" (5 jobs + 5 blog/current-affairs, visible dates) | L | Code | |
| 5.4 | Category, exam, MCQ, past-paper, online-test pages | "Related" link blocks; every important page ≤ 3 clicks from home | L | Code | |

---

## Duplicate category decision table (Phase 2.6)

Data: live API `/api/mcqs/all?category=<slug>` (approved MCQs), 10 Dec 2026. "Shared" = identical question text.

| Pair | MCQs A | MCQs B | Shared | Decision |
|------|-------:|-------:|-------:|----------|
| `pak-study` vs `pak-study-1000-mcqs` | 2,086 | 844 | 821 of 840 unique (98%) | **301** `pak-study-1000-mcqs` → `pak-study` (also `pakstudy-1000-mcqs`, a slug-typo copy of the same 844) |
| `islamic-studies` vs `islamic-study-1000-mcqs` | 2,151 | 919 | 906 of 918 (99%) | **301** `islamic-study-1000-mcqs` → `islamic-studies` |
| `general-knowledge` vs `general-knowledge-1000-mcqs` | 3,404 | 0 | 0 | Different (B empty) → keep both; B is noindex,follow with its own title/H1 "(1000)", intro and a link to `general-knowledge`; GK links back automatically once B has MCQs |
| `everyday-science` vs `everyday-science-important-1000-mcqs` | 2,000 | 0 | 0 | Same treatment as GK (B noindex, cross-linked) |
| `computer` vs `computer-science` vs `computer-science-1000-mcqs` | — (not a DB category) | 0 | 0 | `/category/computer` **301** → `/category/computer-science` (the real DB slug); `computer-science-1000-mcqs` noindex + linked to `computer-science`; both noindex until MCQs exist |
| `/current-affairs` vs `pak-world-affairs-1000-mcqs` | hub page | 0 | — | Different (hub vs empty set) → keep; category noindex, linked to `pak-current-affairs` |
| `Pak-Current-Affairs` vs `pak-current-affairs` | 0 | 0 | identical page | **301** uppercase → lowercase (middleware, any uppercase `/category/` path) |
| `World-Current-Affairs` | 0 | — | — | **301** → `/category/world-current-affairs` |
| `urdu` / `pedagogy` / `mathematics` | not DB slugs | | | **301** → `urdu-mcqs`, `pedagogy-mcqs`, `math` |

Homepage "Most Important and Repeated MCQs" links now point at populated pages only (`pak-study`, `general-knowledge`,
`everyday-science`, `islamic-studies`, `/current-affairs`, `/mcqs`). Only 4 subject categories currently have MCQs
(see MANUAL_TODO.md).

## Title / description changes (Phase 4)

_Filled in Phase 4._
