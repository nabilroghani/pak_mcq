/**
 * Single source of truth for /government-exams/ots
 * (visible content, FAQ JSON-LD and the PDF download).
 *
 * Block types: { type: "p" | "h3", text } | { type: "ul", items } | { type: "table", head, rows }
 * Inline links: [anchor](/path). Bold: **text**.
 * FACT SAFETY: no dates, fees, ages, marks, seats, test patterns or syllabus details.
 * Every factual statement is listed in MANUAL_TODO.md.
 */

export const otsGuideMeta = {
  path: "/government-exams/ots",
  h1: "OTS Test in Pakistan: Pattern, Preparation and Past Papers",
  // Layout template appends " | PakLearners".
  title: "OTS Test in Pakistan: Pattern, Prep & Papers",
  description:
    "OTS test in Pakistan explained: what Open Testing Service does, how it compares with NTS and ETEA, usual subjects, a 6-step prep plan and common mistakes.",
  datePublished: "2026-08-20",
  dateModified: "2026-12-10",
  dateModifiedLabel: "10 December 2026",
  pdfPath: "/downloads/ots-test-pakistan-guide.pdf",
};

export const OTS_OFFICIAL_SITE = "https://ots.org.pk";

export const otsGuideIntro = [
  "OTS (Open Testing Service) is a testing service that runs written tests for other organisations. Departments, institutions and companies hire it to conduct their recruitment and admission tests, and then use the result to shortlist candidates. On this page you will see how OTS differs from NTS, ETEA and the public service commissions, how its tests usually run, what to study and a simple six-step plan.",
];

export const otsGuideSections = [
  {
    id: "what-is-ots",
    title: "What is OTS?",
    blocks: [
      {
        type: "p",
        text: "OTS is a testing service, not a government commission. It does not create jobs or select officers on its own. An organisation that needs to test a large number of candidates hires OTS, and OTS handles the test: applications, roll number slips, test centres, papers and results.",
      },
      {
        type: "p",
        text: "The hiring organisation decides the post, eligibility and what the test should cover. That is why one OTS test can look very different from the next. A clerk test for one department and a teacher test for another may share almost nothing except the testing service. Treat every OTS advertisement as a new exam.",
      },
    ],
  },
  {
    id: "ots-vs-others",
    title: "OTS vs NTS vs ETEA vs PPSC/KPPSC",
    blocks: [
      {
        type: "p",
        text: "Students often mix these up. The simplest way to remember it: OTS, [NTS](/government-exams/nts) and [ETEA](/government-exams/etea) conduct tests for someone else, while [PPSC](/government-exams/ppsc) and [KPPSC](/government-exams/kppsc) are public service commissions that run the selection for government posts themselves.",
      },
      {
        type: "table",
        head: ["", "Type of body", "Who it works for", "Where the result goes"],
        rows: [
          ["OTS", "Testing service", "Organisations that hire it for a test", "To the hiring organisation"],
          ["NTS", "Testing service", "Organisations that hire it for a test", "To the hiring organisation"],
          ["ETEA", "Testing body of the Khyber Pakhtunkhwa government", "KP departments and institutions that engage it", "To the department or institution"],
          ["PPSC / KPPSC", "Provincial public service commission", "The provincial government", "Used by the commission itself for its selection process"],
        ],
      },
      {
        type: "p",
        text: "So with OTS, the testing service runs the paper but the job belongs to the organisation. Questions about the post, salary or joining go to the organisation, not OTS.",
      },
    ],
  },
  {
    id: "how-ots-tests-work",
    title: "How OTS tests usually work",
    blocks: [
      {
        type: "p",
        text: "Most OTS tests follow this general flow. The exact steps depend on the advertisement, so always follow what your ad says.",
      },
      { type: "h3", text: "1. Advertisement by the organisation" },
      { type: "p", text: "The organisation announces the posts, eligibility and that OTS will conduct the test." },
      { type: "h3", text: "2. Apply" },
      {
        type: "p",
        text: "Applications are often submitted online, along with the test fee, by the last date given in the ad.",
      },
      { type: "h3", text: "3. Roll number slip" },
      {
        type: "p",
        text: "Before the test you get a roll number slip with the date, time, centre and instructions. Read every line of it.",
      },
      { type: "h3", text: "4. Written test" },
      { type: "p", text: "Usually an objective test, held at the centre named on your slip." },
      { type: "h3", text: "5. Result" },
      { type: "p", text: "The result is announced and shared with the hiring organisation." },
      { type: "h3", text: "6. Interview or merit step" },
      {
        type: "p",
        text: "Where the organisation requires it, shortlisted candidates move to an interview, document check or merit list prepared by the organisation.",
      },
    ],
  },
  {
    id: "subjects",
    title: "Subjects usually covered",
    blocks: [
      {
        type: "p",
        text: "The paper is set according to the post, so the list changes. For general posts, these areas come up most often:",
      },
      {
        type: "ul",
        items: [
          "English: grammar, vocabulary, sentence correction",
          "Urdu: grammar and basic usage",
          "General knowledge and current affairs",
          "Pakistan Studies",
          "Islamiat (or Ethics where the ad allows it)",
          "Basic maths: percentages, ratios, simple arithmetic",
          "Analytical ability: series, analogies, simple reasoning",
          "A subject-specific portion for technical or professional posts",
        ],
      },
      {
        type: "p",
        text: "The number of questions and the weight of each subject differ from test to test. If the ad gives a syllabus, that is your syllabus. If it does not, check the latest advertisement of the hiring organisation and its notices on the OTS website.",
      },
    ],
  },
  {
    id: "preparation-plan",
    title: "OTS preparation plan",
    blocks: [
      { type: "h3", text: "Step 1: Read the advertisement properly" },
      {
        type: "p",
        text: "Note the post, eligibility, fee, last date and required documents. Save a copy of the ad on your phone.",
      },
      { type: "h3", text: "Step 2: Write down the test pattern given in it" },
      {
        type: "p",
        text: "If the ad or OTS notice lists subjects or a syllabus, copy it into your notebook. Plan only around that list.",
      },
      { type: "h3", text: "Step 3: Fix your English and Urdu basics" },
      {
        type: "p",
        text: "Spend 30 minutes a day on grammar and vocabulary. These are easy marks that many candidates throw away. Practise with our [English MCQs](/category/english).",
      },
      { type: "h3", text: "Step 4: Do GK and Pakistan Studies MCQs daily" },
      {
        type: "p",
        text: "Thirty to forty questions a day from [general knowledge](/category/general-knowledge), [Pakistan Studies](/category/pak-study) and [Pakistan current affairs](/category/pak-current-affairs) builds up fast over a few weeks.",
      },
      { type: "h3", text: "Step 5: Solve past papers" },
      {
        type: "p",
        text: "Past papers of similar posts show you the level of questions. Browse our [past papers section](/past-papers) and [MCQs bank](/mcqs).",
      },
      { type: "h3", text: "Step 6: Take timed tests" },
      {
        type: "p",
        text: "In the last two weeks, attempt full [online practice tests](/online-tests) against the clock. Speed matters as much as knowledge in objective tests.",
      },
    ],
  },
  {
    id: "common-mistakes",
    title: "Common mistakes students make",
    blocks: [
      {
        type: "ul",
        items: [
          "**Assuming every OTS test has the same pattern.** A friend's paper from a different post tells you very little about yours. Go by your own advertisement.",
          "**Ignoring the fee and last date.** Every cycle, some candidates prepare well and then miss the deadline or pay the fee wrongly. Apply early and keep your fee receipt.",
          "**Not reading the roll number slip instructions.** Reporting time, required documents and items not allowed in the hall are all written there. Students get turned away for skipping them.",
          "**Skipping practice under time pressure.** Knowing the answers at home is different from answering them in a timed hall. Do at least a few full timed tests before the real one.",
        ],
      },
    ],
  },
  {
    id: "practice",
    title: "Practice on PakLearners",
    blocks: [
      {
        type: "ul",
        items: [
          "[NTS test guide](/government-exams/nts) and [ETEA test guide](/government-exams/etea), the other testing bodies you will meet",
          "[PPSC exam guide](/government-exams/ppsc) and [KPPSC exam guide](/government-exams/kppsc) for commission jobs",
          "[MCQs by subject and exam](/mcqs) and [past papers](/past-papers)",
          "[Free online practice tests](/online-tests)",
          "[General knowledge MCQs](/category/general-knowledge), [Pakistan Studies MCQs](/category/pak-study), [English MCQs](/category/english) and [Pakistan current affairs MCQs](/category/pak-current-affairs)",
          "[Matric level government jobs guide](/government-exams/matric-level-jobs), since many OTS tests are for lower-grade posts",
          "[Latest government jobs](/jobs) to find the next advertisement",
        ],
      },
    ],
  },
];

/** Visible FAQ. FAQPage JSON-LD uses this exact array. */
export const otsGuideFaqs = [
  {
    q: "What is OTS?",
    a: "OTS stands for Open Testing Service. It runs written tests for organisations that need to screen candidates for jobs or admissions. The organisation decides who it wants to hire, and OTS manages the test itself: applications, roll number slips, centres and results.",
  },
  {
    q: "Is OTS a government department?",
    a: "No. OTS is a testing service, not a government department or public service commission. Government bodies may hire it to conduct a test, but the post, the final selection and the appointment remain with that organisation. For any question about the job itself, contact the hiring organisation.",
  },
  {
    q: "Is the pattern the same for every OTS test?",
    a: "No. Each hiring organisation tells OTS what the test should cover for its post, so the subjects, difficulty and length can change from one test to the next. Your own advertisement and the OTS notice for that test are the only reliable guide to the pattern.",
  },
  {
    q: "How do I apply for an OTS test?",
    a: "Find the advertisement for the post, then follow the application method it gives. In most cases this means filling an online form on the OTS website, paying the test fee and keeping the receipt. Apply a few days before the deadline so a slow website or bank queue does not stop you.",
  },
  {
    q: "How do I prepare for an OTS test?",
    a: "Start from the syllabus in your advertisement. Then give daily time to English, general knowledge, Pakistan Studies and basic maths MCQs, and add the subject portion if your post has one. Finish with past papers of similar posts and a few full tests under time pressure.",
  },
];

export const otsGuideDisclaimer =
  "PakLearners is a study aid, not an official website of OTS or any hiring organisation. Test patterns, fees, dates and eligibility change from test to test. Confirm the latest advertisement and rules on the [official OTS website](https://ots.org.pk) and in the hiring organisation's own notice.";
