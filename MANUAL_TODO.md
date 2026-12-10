
## /government-exams/css

Source: `frontend/src/data/cssGuide.js` (page, FAQ JSON-LD and PDF download all come from this file).
Verify each statement against the latest FPSC CSS advertisement / CSS Competitive Examination Rules on https://www.fpsc.gov.pk.
After editing `cssGuide.js`, regenerate `frontend/public/downloads/css-exam-in-pakistan-guide.pdf` so the download matches the page.

- [ ] CSS is conducted by FPSC (Federal Public Service Commission), Islamabad.
- [ ] Successful candidates usually begin as **BS-17** officers.
- [ ] Occupational groups named as examples: Pakistan Administrative Service, Police Service of Pakistan, Foreign Service of Pakistan (names are current).
- [ ] An **MCQ-Based Preliminary Test (MPT)** is held before the written exam, and only MPT-qualified candidates can sit the written exam (still true for the next cycle?).
- [ ] After the MPT there are four stages: written exam → medical examination → psychological assessment → interview (viva voce), in that order.
- [ ] Allocation to service groups is based on overall merit and the candidate's stated preferences.
- [ ] Compulsory subjects list (kept from the previous page version): English Essay; English (Precis and Composition); General Science and Ability; Current Affairs; Pakistan Affairs; Islamic Studies or Comparative Religion.
- [ ] Optional subjects are chosen from groups listed by FPSC, with limits on how many can be taken per group.
- [ ] Eligibility (general wording only): Pakistani citizen, bachelor's degree from a recognised university, within FPSC's age limit, limited number of attempts, age relaxation for some categories.
- [ ] Comparative Religion is an alternative to Islamic Studies (for eligible candidates).
- [ ] PMS is conducted by provincial public service commissions (PPSC, KPPSC, etc.) for provincial posts.
- [ ] FAQ: "CSS is considered one of the toughest exams in Pakistan" (an opinion, but keep the wording reasonable).
- [ ] FAQ: FPSC publishes the advertisement, takes applications, holds the screening test and written exam, and runs the psychological assessment and interview.
- [ ] Linked blog post `/blog/css-mpt-2027-date-format-preparation-guide` says MPT 2027 was held on 10 Oct 2026. That date has now passed, so update the blog when the CSS 2028 MPT notice is out.
- [ ] Article `datePublished` set to 2026-08-20 (date the page was first committed to git); change it if the real publish date is different.
- [ ] Removed from the old FAQ (unverified): "age limit typically between 21 and 30 years" and "second-division Bachelor's degree". The same claim still appears in `GovernmentExamsPillar.jsx` (CSS card eligibility), so verify it there or soften it.

## /mcqs/fpsc

Source: `frontend/src/data/fpscMcqsPage.js` (visible content and FAQ JSON-LD). Route: `frontend/src/app/(site)/mcqs/fpsc/page.jsx`.

- [ ] Most general FPSC recruitment tests draw on: general knowledge, Pakistan Studies, Islamic Studies, current affairs, English, everyday science, and computer basics for IT-related posts.
- [ ] Many FPSC posts have a job-specific subject part (e.g. accounts, law, engineering).
- [ ] Subjects, number of questions and marks are set per post in each FPSC advertisement (page gives no numbers).
- [ ] FAQ: all MCQs, subject banks and sample questions on the page are free to use.
- [ ] FAQ / disclaimer: these are practice MCQs from the PakLearners bank, not official or leaked FPSC questions.
- [ ] Sample MCQs: 10 real items copied from the DB (`/api/mcqs/all`, approved, pulled 10 Dec 2026). MongoDB `_id`s are in the data file. I checked the answers myself (Singapore → Malaysia, Red Sea → Arabia and Africa, Amnesty HQ → London, KP old name → NWFP, Quaid-e-Azam Solar Park → Bahawalpur, Nili-Ravi → Buffalo, Badr → 2 AH, 2nd Islamic month → Safar, ozone → ultraviolet, photoreceptors → retina). Please re-check them.
- [ ] Sample MCQ wording is the DB's own text (only whitespace normalised). It has minor grammar issues ("Red sea is between?", "Situated in which City?"). Fix the wording in the DB if you want, then update the data file.
- [ ] DB data quality: 0 MCQs are tagged FPSC. Some DB answers are wrong (e.g. "Which Surah is considered as 1/4 of the Holy Quran?" → stored "Nass"; "Ibn-e-Maja wrote ___ book?" → stored "Kitab al Tafsir"; "FPSC is governed by?" has broken options). Audit the bank.
- [ ] `/category/english`, `/category/computer-science` and `/category/pak-current-affairs` currently have **0 approved MCQs** in the DB but are linked from the subject grid. Add questions or remove those links.
- [ ] The `/online-tests/fpsc` link to `/mcqs/fpsc` only exists through the generic pillar/nav. Once the in-progress ResourceHub work lands, confirm it has a descriptive "FPSC MCQs" link.

## /current-affairs/daily

Static text: `frontend/src/data/dailyCurrentAffairsPage.js`. Live list: `frontend/src/lib/dailyCurrentAffairs.js` (route `app/(site)/current-affairs/daily/page.jsx`).

**Data status (checked 10 Dec 2026 against the live API):**
- [ ] **No current affairs content exists in the database.** All 19 current-affairs categories (`pak-current-affairs`, `world-current-affairs`, `pak-world-affairs-1000-mcqs`, and children such as `current-federal-ministers`, `current-world-leaders`, `current-chief-justices`, …) have 0 approved MCQs, and there are 0 pending ones. Until you add some, the page shows an amber note ("No daily current affairs MCQs have been published here yet. New updates are added regularly.") and falls back to the newest **General Knowledge** MCQs, clearly labelled as GK (max 100, 20 per page).
- [ ] **The newest item in the whole MCQ bank is 21 July 2026** (about 5 months old). All 12,273 approved MCQs were created 1–21 July 2026. The GK fallback's newest item is **4 July 2026**, so the visible "Last updated" currently reads 4 July 2026 (labelled "newest question added to the bank"). It's honest, but looks stale for a "daily" page. The first pages of the fallback all share that date because the GK bank was bulk-uploaded.
- [ ] Other dated content is also old: the only quiz ("QUIZ OF THE DAY...") is from 25 Apr 2026 and has 0 MCQs; the only job post is from 25 Apr 2026.
- [ ] The GK fallback uses the DB's own wording, which has typos and some wrong answers (see the `/mcqs/fpsc` notes). Audit the newest GK items, since they are now shown first.
- [ ] Set `NEXT_PUBLIC_API_BASE_URL` in the production build environment. Without it the server fetches `http://localhost:5000/api`, and the page shows "could not be loaded".

**Sitemap:**
- [x] `/current-affairs/daily` is in the sitemap, with `lastModified` = date of the newest item the page lists (added in `app/sitemap.js`, same pattern as `/jobs`). Today that is 4 July 2026 (GK fallback).

**Claims to verify (general, no numbers given):**
- [ ] Current affairs overlaps with GK and Pakistan Studies in most general recruitment tests.
- [ ] In CSS and PMS, current affairs is a full written paper.
- [ ] Organisations named as examples: UN, SCO, OIC, SAARC.
- [ ] FAQ: the page list refreshes every hour (true for the code: `revalidate = 3600`, data cache 1 h).
- [ ] FAQ: "half an hour a day is plenty" for most tests (advice, not a fact).

## /government-exams/matric-level-jobs

New page. Content: `frontend/src/data/matricJobsGuide.js` (page, FAQ JSON-LD and the PDF `public/downloads/matric-level-government-jobs-guide.pdf` all come from it; regenerate the PDF after edits).

**Your task:**
- [ ] **Add a verified table of recent matric-level advertisements (post, department, source link) from official sites.** The page has no table yet because no verified ads exist in the database (the jobs collection has 1 item, from 25 Apr 2026).

**Factual statements to verify:**
- [ ] Matric-level posts usually sit around BPS-1 to BPS-5/6, and grade/qualification depend on the department and ad.
- [ ] The same job title can carry a different grade or qualification in different departments.
- [ ] Some matric posts also require a typing speed, a driving licence, a trade certificate or a physical standard.
- [ ] Post categories: clerical/office support (junior clerk type), support staff, drivers, security and police constable-type posts (with physical tests), technical helpers, field posts.
- [ ] Bodies that may run matric-level tests: PPSC, KPPSC, FPSC, SPSC, BPSC, AJKPSC, NTS, ETEA, OTS and departmental testing. The page does not say any one body handles all matric posts.
- [ ] Matric-level tests are mostly MCQ-based, and subjects usually come from English, Urdu, GK, Pakistan Studies, Islamiat, basic maths, basic computer and current affairs.
- [ ] FAQ: departments that hire matric candidates include education, health, police, revenue, local government, courts and federal ministries.
- [ ] FAQ: some posts have an interview, some a physical/skill test, some go straight to a merit list.
- [ ] Advice (not facts, but sanity-check): "30–40 MCQs a day", "two to three months of preparation", "apply 3 days early" (PDF checklist).
- [ ] New sentence added to the PPSC pillar: "Some lower-grade posts in Punjab accept matric as the minimum." (The KPPSC page got a plain link sentence with no new claim.)
- [ ] New ExamCard text on the /government-exams hub (authority, eligibility, pattern) repeats the general statements above.

**Content gaps:**
- [ ] Linked categories `/category/english`, `/category/urdu-mcqs`, `/category/computer-science` and `/category/math` have **0 MCQs** in the DB. `/category/urdu` and `/category/computer` (from the brief) do not exist as categories, so the page uses the real slugs `urdu-mcqs` and `computer-science`.
