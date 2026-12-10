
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
