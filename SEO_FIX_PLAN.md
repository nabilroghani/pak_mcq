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
| 2.1 | `/sitemap.xml` | Dynamic sitemap: static pages + lowercase category pages that have MCQs + kept KPPSC test pages + blog + jobs; real `lastModified`; exclude auth, redirects, noindex, 404; split if > 5,000 | M | Code | |
| 2.2 | `/robots.txt` | Allow public, disallow `/login /signup /forgot-password /reset-password /admin /api`, sitemap reference | L | Code (+ redeploy = Manual) | |
| 2.3 | `/login /signup /forgot-password /reset-password/* /admin/*` | `noindex,follow` metadata | L | Code | |
| 2.4 | `/government-exams/kppsc/online-tests/*` | `noindex,follow` except assistant, section-officer, tehsildar, asp, pms, patwari, subject/{general-knowledge,pakistan-studies,current-affairs,english,kp-affairs}; noindexed ones out of sitemap; nothing deleted | L | Code | |
| 2.5 | `/category/Pak-Current-Affairs`, `/category/World-Current-Affairs` (any uppercase) | 301 → lowercase (middleware); internal links normalised | L | Code | |
| 2.6 | Duplicate categories | Data comparison → 301 or differentiate (decision table below) | M | Code | |
| 2.7 | `www.paklearners.com` | 301 www → non-www (middleware host check; hosting-level redirect recommended) | L | Code + Manual | |

## Phase 3 — Broken and empty pages

| # | URLs | Fix | Risk | Type | Status |
|---|------|-----|------|------|--------|
| 3.1 | `/jobs`, `/online-tests/start`, `/study-resources/books`, `/about` | Real H1 + intro + server-rendered content, canonical | M | Code | |
| 3.2 | `/mcqs/pakistan-studies`, `/mcqs/general-knowledge`, `/mcqs/current-affairs` | 301 → `/category/pak-study`, `/category/general-knowledge`, `/current-affairs`; unknown `/mcqs/*` → 404 | L | Code | |
| 3.3 | `/css-past-papers` | 301 → `/government-exams/css` | L | Code | |
| 3.4 | `/government-exams/{fpsc,ppsc}/online-tests` | 301 → `/online-tests/{fpsc,ppsc}` + fix source links (FpscPastPapersPillar, PpscPastPapersPillar) | L | Code | |
| 3.5 | All internal links | Replace links to redirecting/404 URLs with final URLs (`/fpsc-past-papers`, `/css-past-papers`, `/category/computer|urdu|pedagogy`, `/online-tests/kppsc`, …) | L | Code | |
| 3.6 | Footer | `href="#"` → real URLs or removed; aria-label + `rel="noopener noreferrer"` on icon/external links | L | Code | |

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

_Filled in Phase 2 from live API data (`/api/mcqs/all?category=…`)._

## Title / description changes (Phase 4)

_Filled in Phase 4._
