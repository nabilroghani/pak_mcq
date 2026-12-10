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
| 4.1 | All pages | Titles 30–60 chars (incl. " \| PakLearners"), descriptions 70–160, keyword first, unique, self-canonical, OG + Twitter | M | Code || Done |
| 4.2 | `/` | Organization + WebSite JSON-LD | L | Code || Done |
| 4.3 | Hubs / categories | BreadcrumbList JSON-LD | L | Code || Done |
| 4.4 | FAQ pages | FAQPage only where FAQ is visible and identical | L | Code || Done |
| 4.5 | Images | Hero alt rewritten, width/height everywhere, `priority` on hero | L | Code || Done |

Phase 4 notes:
- Checked every one of the 99 sitemap URLs on the local build: title 30–60 chars (incl. " | PakLearners"),
  description 74–160, no duplicate titles/descriptions, self-canonical, og:title + twitter:card, exactly one H1,
  BreadcrumbList JSON-LD on every page except `/` (which has Organization + WebSite + FAQPage), all `<img>` with
  alt + width + height, homepage hero `priority`.
- FAQPage: 31 accordions rendered only the open answer → every answer is now in the HTML (closed ones hidden
  with `display:none`), and 4 schema answers were reworded to match the visible text exactly.
- Visible H1s and page copy were not changed; only `<title>`/meta description (`seoTitle`, `metaTitle`,
  `metaDescription`, `metadata`) were edited. Facts in descriptions are taken from the existing page copy.
- KPPSC post tests: title template "KPPSC {Post} Online Test" (abbreviation used when the post name is long).

## Phase 5 — Thin hubs and internal linking

| # | URLs | Fix | Risk | Type | Status |
|---|------|-----|------|------|--------|
| 5.1 | `/mcqs/{fpsc,ppsc,etea,nts,spsc,bpsc}`, `/past-papers/{etea,nts,spsc,bpsc}`, `/online-tests/*`, `/current-affairs/*`, `/study-resources/*`, `/mcqs`, `/past-papers`, `/online-tests` | 150–250 word intro, "How to use this section", links to exam hub / MCQs / past papers / tests / subjects, 3-question FAQ (no invented facts) | M | Code || Done |
| 5.2 | `/government-exams/css`, `/ots`, `/pms`, `/kppsc/eligibility`, `/kppsc/preparation` | Overview, stages, subjects, roadmap, FAQ with general safe info; factual claims listed in MANUAL_TODO | M | Code + Manual verify || Done (by the parallel content session — see note) |
| 5.3 | `/` | Server-rendered "Latest Updates" (5 jobs + 5 blog/current-affairs, visible dates) | L | Code || Done |
| 5.4 | Category, exam, MCQ, past-paper, online-test pages | "Related" link blocks; every important page ≤ 3 clicks from home | L | Code || Done |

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

| URL | Old title (len) | New title (len) | Old description (len) | New description (len) |
|---|---|---|---|---|
| `/about` | About PakLearners – Exam Prep Platform \| PakLearners (52) | unchanged | Learn about PakLearners — Pakistan's platform for government exam preparation with MCQs, past papers, online tests and study resources for FPSC, PPSC, KPPSC and NTS. (165) | About PakLearners — Pakistan's free government exam prep platform: MCQs, past papers, online tests and study resources for FPSC, PPSC, KPPSC and NTS. (149) |
| `/disclaimer` | Disclaimer \| PakLearners (24) | Disclaimer – Use of MCQs & Exam Content \| PakLearners (53) | — | unchanged |
| `/government-exams` | Government Exams in Pakistan – FPSC, PPSC, KPPSC & More \| PakLearners (69) | Government Exams Pakistan – FPSC, PPSC, KPPSC \| PakLearners (59) | — | unchanged |
| `/government-exams/ajkpsc` | AJKPSC Jobs, Syllabus, Result & Preparation Guide 2026 \| PakLearners (68) | AJKPSC Jobs, Syllabus & Preparation Guide 2026 \| PakLearners (60) | — | unchanged |
| `/government-exams/bpsc` | BPSC Jobs, Syllabus, Result & Preparation Guide 2026 \| PakLearners (66) | BPSC Jobs, Syllabus & Preparation Guide 2026 \| PakLearners (58) | — | unchanged |
| `/government-exams/etea` | ETEA Exams in Pakistan – Complete Guide & Preparation \| PakLearners (67) | ETEA Exams – Complete Guide & Preparation \| PakLearners (55) | — | unchanged |
| `/government-exams/fpsc` | FPSC Exams in Pakistan – Complete Guide & Preparation \| PakLearners (67) | FPSC Exams – Complete Guide & Preparation \| PakLearners (55) | — | unchanged |
| `/government-exams/fpsc/asf` | ASF Jobs via FPSC – Eligibility, Test Pattern & Past Papers Guide \| PakLearners (79) | ASF Jobs via FPSC – Eligibility & Test Pattern \| PakLearners (60) | Complete guide to ASF (Airport Security Force) recruitment through FPSC — eligibility for Assistant Director and Inspector posts, physical standards, test pattern, and preparation strategy. (189) | Guide to ASF (Airport Security Force) recruitment through FPSC — Assistant Director and Inspector eligibility, physical standards, test pattern and preparation. (160) |
| `/government-exams/kppsc/eligibility` | KPPSC Eligibility – Qualification, Age & Domicile Rules \| PakLearners (69) | KPPSC Eligibility Criteria – Age & Domicile \| PakLearners (57) | — | unchanged |
| `/government-exams/kppsc/jobs` | KPPSC Jobs 2026 – Latest Vacancies & Apply Online \| PakLearners (63) | KPPSC Jobs 2026 – Vacancies & How to Apply \| PakLearners (56) | — | unchanged |
| `/government-exams/kppsc/mcqs` | KPPSC MCQs 2026 – Online Practice & Subject-Wise Questions \| PakLearners (72) | KPPSC MCQs 2026 – Subject-Wise Online Practice \| PakLearners (60) | — | unchanged |
| `/government-exams/kppsc/online-tests` | KPPSC Online Test 2026 – Free Mock Tests & MCQs \| PakLearners (61) | KPPSC Online Test 2026 – Free Mock Tests \| PakLearners (54) | — | unchanged |
| `/government-exams/kppsc/online-tests/asp` | Assistant Superintendent of Police (ASP) Online Test – KPPSC Online Practice \| PakLearners (90) | KPPSC ASP Online Test \| PakLearners (35) | Practice Assistant Superintendent of Police (ASP) Online Test MCQs for KPPSC recruitment exams. General Knowledge, Current Affairs, and analytical MCQs for ASP aspirants (169) | Free KPPSC ASP Online Test practice for recruitment exams. General Knowledge, Current Affairs, and analytical MCQs for ASP aspirants (132) |
| `/government-exams/kppsc/online-tests/assistant` | Assistant Online Test – KPPSC Online Practice \| PakLearners (59) | KPPSC Assistant Online Test \| PakLearners (41) | Practice Assistant Online Test MCQs for KPPSC recruitment exams. General Knowledge, English, Computer basics, and clerical-aptitude style MCQs for the Assistant post (165) | Free KPPSC Assistant Online Test with practice MCQs and answers for KPPSC recruitment exams. (92) |
| `/government-exams/kppsc/online-tests/patwari` | Patwari Online Test – KPPSC Online Practice \| PakLearners (57) | KPPSC Patwari Online Test \| PakLearners (39) | Practice Patwari Online Test MCQs for KPPSC recruitment exams. General Knowledge, Everyday Science, Urdu, and basic revenue-related MCQs for Patwari candidates (159) | Free KPPSC Patwari Online Test practice for recruitment exams. General Knowledge, Everyday Science, Urdu, and basic revenue-related MCQs for Patwari candidates (159) |
| `/government-exams/kppsc/online-tests/pms` | KPPSC PMS Online Test – Free PMS MCQs & Practice Tests \| PakLearners (68) | KPPSC PMS Online Test – Free PMS MCQs \| PakLearners (51) | — | unchanged |
| `/government-exams/kppsc/online-tests/section-officer` | Section Officer Online Test – KPPSC Online Practice \| PakLearners (65) | KPPSC Section Officer Online Test \| PakLearners (47) | Practice Section Officer Online Test MCQs for KPPSC recruitment exams. Pakistan Studies, General Knowledge, and administration-related MCQs for Section Officer candidates (170) | Free KPPSC Section Officer Online Test with practice MCQs and answers for KPPSC recruitment exams. (98) |
| `/government-exams/kppsc/online-tests/tehsildar` | Tehsildar Online Test – KPPSC Online Practice \| PakLearners (59) | KPPSC Tehsildar Online Test \| PakLearners (41) | Practice Tehsildar Online Test MCQs for KPPSC recruitment exams. Land revenue basics, General Knowledge, and Khyber Pakhtunkhwa Affairs MCQs for Tehsildar aspirants (164) | Free KPPSC Tehsildar Online Test with practice MCQs and answers for KPPSC recruitment exams. (92) |
| `/government-exams/kppsc/syllabus` | KPPSC Syllabus 2026 – Latest Subject-Wise Syllabus & PDF \| PakLearners (70) | KPPSC Syllabus 2026 – Subject-Wise Syllabus \| PakLearners (57) | — | unchanged |
| `/government-exams/kppsc/test-schedule` | KPPSC Test Schedule 2026 – Written, Physical & Interview Dates by Post \| PakLearners (84) | KPPSC Test Schedule 2026 – Written & Interview \| PakLearners (60) | Track official KPPSC test schedules 2026 — physical test, written exam, and interview dates by post, advertisement number, and case number. Updated as KPPSC announces new schedules. (181) | Track KPPSC test schedules 2026 — physical test, written exam and interview dates by post, advertisement and case number, updated as KPPSC announces them. (154) |
| `/government-exams/mod` | MOD Jobs Pakistan – Ministry of Defence Test Preparation, MCQs & Past Papers \| PakLearners (90) | MOD Jobs – Ministry of Defence Test Prep \| PakLearners (54) | Complete guide to Ministry of Defence (MOD) jobs in Pakistan — eligibility, recruitment process, test pattern, syllabus, and preparation strategy for BS-01 to BS-18 civilian posts. (180) | Guide to Ministry of Defence (MOD) jobs in Pakistan — eligibility, recruitment process, test pattern and preparation for BS-01 to BS-18 civilian jobs. (150) |
| `/government-exams/nts` | NTS Exams in Pakistan – Complete Guide & Preparation \| PakLearners (66) | NTS Exams – Complete Guide & Preparation \| PakLearners (54) | — | unchanged |
| `/government-exams/ots` | OTS Tests in Pakistan – Jobs, Syllabus & MCQs Preparation \| PakLearners (71) | OTS Tests in Pakistan – Syllabus & MCQs Prep \| PakLearners (58) | — | unchanged |
| `/government-exams/pms` | PMS Exam in Pakistan – Syllabus, Eligibility & Preparation \| PakLearners (72) | PMS Exam in Pakistan: Stages, Subjects & Prep \| PakLearners (59) | Complete PMS exam guide — provincial management service eligibility, exam pattern, compulsory subjects and preparation strategy for PPSC and KPPSC. (147) | PMS exam in Pakistan explained: which provincial commission holds it, exam stages, PMS vs CSS, subjects to focus on, a 7-step prep roadmap and FAQs. (148) |
| `/government-exams/ppsc` | PPSC Exams in Pakistan – Complete Guide & Preparation \| PakLearners (67) | PPSC Exams – Complete Guide & Preparation \| PakLearners (55) | — | unchanged |
| `/government-exams/spsc` | SPSC Exams in Pakistan – Complete Guide & Preparation \| PakLearners (67) | SPSC Exams – Complete Guide & Preparation \| PakLearners (55) | — | unchanged |
| `/government-exams/spsc/cce` | SPSC CCE 2026 – Combined Competitive Examination Guide, Syllabus & Past Papers \| PakLearners (92) | SPSC CCE 2026 – Syllabus & Exam Guide \| PakLearners (51) | Complete guide to SPSC's Combined Competitive Examination (CCE) — eligibility, 12-paper structure, compulsory and optional subjects, syllabus, and preparation strategy for Sindh's top provincial exam. (200) | Guide to SPSC's Combined Competitive Examination (CCE) — eligibility, 12-paper structure, compulsory and optional subjects, syllabus and preparation strategy. (158) |
| `/mcqs/ajkpsc` | AJKPSC MCQs – 20 Practice Questions with Answers (AJK GK, Pak Study & More) \| PakLearners (89) | AJKPSC MCQs – 20 Practice Questions & Answers \| PakLearners (59) | Practice 20 AJKPSC MCQs with answers — Azad Kashmir general knowledge, Pakistan Studies, Islamic Studies, Science and English. Free MCQ practice for AJKPSC exams. (162) | Practice 20 AJKPSC MCQs with answers — Azad Kashmir GK, Pakistan Studies, Islamic Studies, Science and English. Free practice for AJKPSC exams. (143) |
| `/mcqs/kppsc` | KPPSC MCQs – 50 Practice Questions with Answers (Pak Study, GK, Islamiat & More) \| PakLearners (94) | KPPSC MCQs – 50 Practice Questions & Answers \| PakLearners (58) | Practice 50 KPPSC MCQs with answers covering Pakistan Studies, General Knowledge, Islamic Studies, Everyday Science, English and Computer. Free KPPSC MCQ practice with explanations. (181) | Practice 50 KPPSC MCQs with answers on Pakistan Studies, GK, Islamic Studies, Everyday Science, English and Computer. Free KPPSC practice with explanations. (156) |
| `/mcqs/mod` | MOD MCQs – 30 Practice Questions with Answers for Ministry of Defence Test \| PakLearners (88) | MOD MCQs – 30 Practice Questions with Answers \| PakLearners (59) | Practice 30 MOD MCQs with answers — General Knowledge, Pakistan Studies, English, Math/Reasoning, and Islamic Studies for the Ministry of Defence screening test. (161) | Practice 30 MOD MCQs with answers — General Knowledge, Pakistan Studies, English, Math/Reasoning and Islamic Studies for the Ministry of Defence test. (150) |
| `/online-tests/mod` | MOD Online Test – Free Timed Mock Test for Ministry of Defence Preparation \| PakLearners (88) | MOD Online Test – Free Timed Mock Test \| PakLearners (52) | Practice with a free MOD online mock test — timed, exam-style questions to build speed and accuracy for the Ministry of Defence screening test. Track your progress before test day. (180) | Take a free MOD online mock test — timed, exam-style questions to build speed and accuracy for the Ministry of Defence screening test. (134) |
| `/past-papers/ajkpsc` | AJKPSC Past Papers – Preparation Guide & How to Use Them Effectively \| PakLearners (82) | AJKPSC Past Papers – Preparation Guide \| PakLearners (52) | Everything you need to know about AJKPSC past papers — why they matter, how to analyze them, and how to prepare for AJKPSC exams while papers are added to this page. (165) | AJKPSC past papers guide — why they matter, how to analyse them and how to prepare for AJKPSC exams while papers are added to this page. (136) |
| `/past-papers/bpsc` | BPSC Past Papers \| PakLearners (30) | BPSC Past Papers – Guide & Practice MCQs \| PakLearners (54) | — | unchanged |
| `/past-papers/etea` | ETEA Past Papers \| PakLearners (30) | ETEA Past Papers – Guide & Practice MCQs \| PakLearners (54) | — | unchanged |
| `/past-papers/fpsc` | FPSC Past Papers – Previous Papers & Solved MCQs \| PakLearners (62) | FPSC Past Papers – Previous & Solved MCQs \| PakLearners (55) | — | unchanged |
| `/past-papers/kppsc` | KPPSC Past Papers – Previous Papers & Solved MCQs \| PakLearners (63) | KPPSC Past Papers – Previous & Solved MCQs \| PakLearners (56) | — | unchanged |
| `/past-papers/mod` | MOD Past Papers – Ministry of Defence Test Preparation Guide & Sample Questions \| PakLearners (93) | MOD Past Papers – Sample Questions & Guide \| PakLearners (56) | MOD past papers guide for Ministry of Defence recruitment tests — how to prepare, what to expect, and sample practice questions in the style of MOD's screening test. (165) | MOD past papers guide for Ministry of Defence recruitment tests — how to prepare, what to expect and sample questions in the style of the MOD screening test. (157) |
| `/past-papers/nts` | NTS Past Papers \| PakLearners (29) | NTS Past Papers – Guide & Practice MCQs \| PakLearners (53) | — | unchanged |
| `/past-papers/ppsc` | PPSC Past Papers – Previous Papers & Solved MCQs \| PakLearners (62) | PPSC Past Papers – Previous & Solved MCQs \| PakLearners (55) | — | unchanged |
| `/past-papers/spsc` | SPSC Past Papers \| PakLearners (30) | SPSC Past Papers – Guide & Practice MCQs \| PakLearners (54) | — | unchanged |
| `/privacy-policy` | Privacy Policy \| PakLearners (28) | Privacy Policy – How We Use Your Data \| PakLearners (51) | — | unchanged |
| `/results` | Government Exam Results in Pakistan – Updates & Roll Numbers \| PakLearners (74) | Government Exam Results in Pakistan \| PakLearners (49) | — | unchanged |
| `/study-resources/exam-tips` | Exam Tips \| PakLearners (23) | Exam Tips for MCQ-Based Government Tests \| PakLearners (54) | — | unchanged |
| `/study-resources/study-notes` | Study Notes \| PakLearners (25) | Study Notes for Competitive Exams \| PakLearners (47) | — | unchanged |
| `/study-resources/syllabus` | Exam Syllabus \| PakLearners (27) | Exam Syllabus – FPSC, PPSC, KPPSC & CSS \| PakLearners (53) | — | unchanged |
| `/blog/kppsc-pms-officer-written-exam-2026-schedule-preparation` | PMS Officer Written Exam 2026 – Full Schedule, Syllabus & Preparation Guide \| PakLearners (89) | KPPSC PMS Written Exam 2026 – Schedule & Prep \| PakLearners (59) | KPPSC's PMS Officer Written Exam 2026 runs 14–31 October. Get the full paper-wise schedule, compulsory and optional subjects, and a practical preparation strategy. (163) | KPPSC's PMS Officer Written Exam 2026 runs 14–31 October. Paper-wise schedule, compulsory and optional subjects, and a practical preparation strategy. (150) |
| `/blog/css-mpt-2027-date-format-preparation-guide` | CSS MPT 2027 – Date (10 October 2026), Pass Marks, Syllabus & Preparation Guide \| PakLearners (93) | CSS MPT 2027 – Date, Pass Marks & Preparation \| PakLearners (59) | CSS MPT 2027 is now on 10 October 2026. Get the revised date, test format (200 MCQs, 200 minutes), pass marks, what to carry, and a practical last-days preparation plan. (169) | CSS MPT 2027 is on 10 October 2026. Revised date, test format (200 MCQs, 200 minutes), pass marks, what to carry and a last-days preparation plan. (146) |
| `/blog/fpsc-written-test-october-2026-preparation-guide` | FPSC Written Test October 2026 – Complete Preparation Guide (Phase-3/2026) \| PakLearners (88) | FPSC Written Test October 2026 – Prep Guide \| PakLearners (57) | Preparing for the FPSC written test in October 2026? Here's a practical, time-based preparation plan covering exam pattern, priority subjects, past papers, and common mistakes to avoid. (185) | Preparing for the FPSC written test in October 2026? A time-based plan covering exam pattern, priority subjects, past papers and common mistakes to avoid. (154) |
| `/blog/fpsc-vs-ppsc-vs-kppsc-public-service-commissions-pakistan` | FPSC vs PPSC vs KPPSC vs Other Public Service Commissions in Pakistan – Complete Guide \| PakLearners (100) | FPSC vs PPSC vs KPPSC – Commissions Compared \| PakLearners (58) | Confused between FPSC, PPSC, KPPSC and other public service commissions in Pakistan? Compare jurisdiction, exam pattern, and posts to find the right competitive exam for you. (174) | FPSC, PPSC, KPPSC or another public service commission? Compare jurisdiction, exam pattern and posts to find the right competitive exam for you. (144) |
| `/blog/bps-pay-scale-2026-pakistan-explained` | BPS Pay Scale 2026 Pakistan – What Changed and What It Means for Job Seekers \| PakLearners (90) | BPS Pay Scale 2026 Pakistan – What Changed \| PakLearners (56) | Pakistan's Basic Pay Scales were revised in 2026. Here's what actually changed, how the BPS grading system works, and what it means if you're preparing for a government job. (173) | Pakistan's Basic Pay Scales were revised in 2026. What changed, how the BPS grading system works, and what it means if you're preparing for a government job. (157) |
| `/blog/fpsc-october-2026-test-subject-wise-preparation-hub` | FPSC October 2026 Test – Subject-Wise Preparation Hub (MCQs, Past Papers & Syllabus) \| PakLearners (98) | FPSC October 2026 Test – Subject-Wise Prep Hub \| PakLearners (60) | Preparing for the FPSC October 2026 test? This subject-wise FPSC preparation hub links you to General Knowledge, Pakistan Studies, Current Affairs, and more MCQs, past papers, and mock tests. (191) | Subject-wise FPSC October 2026 preparation hub: General Knowledge, Pakistan Studies, Current Affairs and more MCQs, past papers and mock tests. (143) |
| `/blog/how-to-prepare-for-kppsc-exams-2026` | How to Prepare for KPPSC Exams in 2026 \| Complete Guide \| PakLearners (69) | How to Prepare for KPPSC Exams in 2026 \| PakLearners (52) | — | unchanged |

Phase 5 notes:
- 30 hubs now carry a 154–198-word intro, a "How to Use This Section" list and a 3-question FAQ (FAQPage JSON-LD
  matches the visible text): `/mcqs/{ppsc,etea,nts,spsc,bpsc}`, `/past-papers/{bpsc,etea,nts,spsc}`,
  `/online-tests/{ajkpsc,bpsc,etea,fpsc,nts,ppsc,spsc}`, 4 `/current-affairs/*` and 5 `/study-resources/*` topic hubs,
  and the 5 section hubs (`/mcqs`, `/past-papers`, `/online-tests`, `/current-affairs`, `/study-resources`).
  Copy lives in `src/data/hubContent.js`; it contains no dates, fees, age limits, marks, seats or syllabus details.
- 5.2: `/government-exams/css`, `/pms`, `/ots`, `/kppsc/eligibility` and `/kppsc/preparation` were rewritten by the
  parallel content session (commits 900dfef, 2cb2809, b571c47 and its KPPSC guide work). By the owner's decision
  this session did not edit those pages; their factual claims are listed in MANUAL_TODO.md by that session.
- 5.3: the homepage "Latest Updates" block is server-rendered with visible dates: 5 newest blog posts + newest jobs
  (the database currently holds 1 job advert).
- 5.4: all 99 sitemap URLs are ≤ 3 clicks from `/` (76 at depth 1, 21 at depth 2, 1 at depth 3). Hubs and category
  pages carry "Related" link blocks.

