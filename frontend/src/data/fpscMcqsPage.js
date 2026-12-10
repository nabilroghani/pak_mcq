/**
 * Single source of truth for /mcqs/fpsc (visible content + FAQPage JSON-LD).
 *
 * Inline links use markdown syntax: [anchor text](/path).
 * FACT SAFETY: no dates, fees, marks, question counts, age limits or seats.
 * Factual claims are listed in MANUAL_TODO.md under "/mcqs/fpsc".
 */

export const fpscMcqsMeta = {
  path: "/mcqs/fpsc",
  h1: "FPSC MCQs: Practice Questions for Federal Government Jobs",
  // Layout template appends " | PakLearners".
  title: "FPSC MCQs: Free Practice Questions & Answers",
  description:
    "Free FPSC MCQs with answers in GK, Pakistan Studies, Islamiat, everyday science and English, plus practice tips and links to FPSC past papers and tests.",
  dateModified: "2026-12-10",
  dateModifiedLabel: "10 December 2026",
  pdfPath: "/downloads/fpsc-mcqs-practice-guide.pdf",
};

export const fpscMcqsIntro = [
  "This page is for anyone preparing for an FPSC test for a federal government job. You will find subject-wise MCQ practice, ten sample questions with answers, and a simple way to practise that actually sticks. Start with the subjects you are weakest in. Then come back here for the timed tests and past papers.",
];

/**
 * Sections in page order. Blocks:
 *  { type: "p", text } | { type: "ul", items } | { type: "h3", text }
 *  { type: "subjects" } | { type: "samples" }  (rendered by the component)
 */
export const fpscMcqsSections = [
  {
    id: "what-comes-in-fpsc",
    title: "What kind of MCQs come in FPSC tests?",
    blocks: [
      {
        type: "p",
        text: "FPSC recruits for many different federal posts, so there is no single paper that fits every job. Still, most general recruitment tests draw on the same pool of subjects. If you build these well, you are ready for a large part of almost any FPSC screening test.",
      },
      {
        type: "ul",
        items: [
          "**General knowledge:** world geography, international organisations, capitals, famous firsts and important events.",
          "**Pakistan Studies:** the Pakistan Movement, constitutional history, geography, economy and key personalities.",
          "**Islamic Studies (Islamiat):** basic beliefs, the life of the Holy Prophet (PBUH), Quran and Hadith, and Islamic history.",
          "**Current affairs:** national and international news from roughly the last year.",
          "**English:** grammar, vocabulary, synonyms and antonyms, and sentence correction.",
          "**Everyday science:** human body, diseases, physics and chemistry basics, space and environment.",
          "**Computer:** basic computing terms, MS Office and internet use, mainly for posts that mention IT skills.",
        ],
      },
      {
        type: "p",
        text: "Many posts also have a subject-specific part linked to the job, such as accounts, law or engineering. The exact subjects, number of questions and marks are set separately for each post, so check the latest FPSC advertisement and syllabus for your post before you plan.",
      },
    ],
  },
  {
    id: "practice-by-subject",
    title: "Practice FPSC MCQs by subject",
    blocks: [
      {
        type: "p",
        text: "Each link below opens a full subject bank on PakLearners. Pick one subject per sitting. Finish a set, check your mistakes, then move on.",
      },
      { type: "subjects" },
    ],
  },
  {
    id: "sample-mcqs",
    title: "Sample FPSC MCQs with answers",
    blocks: [
      {
        type: "p",
        text: "These ten questions are taken from the PakLearners MCQ bank and cover the general subjects FPSC tests usually include. They are practice questions, not leaked or official FPSC questions. Try each one before you look at the answer.",
      },
      { type: "samples" },
    ],
  },
  {
    id: "how-to-practice",
    title: "How to practise FPSC MCQs properly",
    blocks: [
      {
        type: "p",
        text: "Solving thousands of MCQs means little if the same mistakes keep coming back. This routine works well for most students.",
      },
      { type: "h3", text: "1. Go topic by topic first" },
      {
        type: "p",
        text: "Do one subject at a time for the first few weeks. Pakistan Studies one day, everyday science the next. Your brain links facts better when they sit together.",
      },
      { type: "h3", text: "2. Keep a wrong-answer notebook" },
      {
        type: "p",
        text: "Every MCQ you get wrong goes in one notebook, with the right answer and one line on why. Read it every Sunday. This single habit beats solving new questions endlessly.",
      },
      { type: "h3", text: "3. Revise repeated questions" },
      {
        type: "p",
        text: "Some facts appear again and again in government tests. When you see a question for the second or third time, mark it. Those are your must-know facts before test day.",
      },
      { type: "h3", text: "4. Move to timed tests" },
      {
        type: "p",
        text: "Once a subject feels comfortable, switch to [timed FPSC online tests](/online-tests/fpsc). Knowing an answer is one skill. Picking it quickly under pressure is another.",
      },
      { type: "h3", text: "5. Read the news daily" },
      {
        type: "p",
        text: "Current affairs cannot be crammed in the last week. Spend 20 minutes a day on our [daily current affairs updates](/current-affairs/daily) and note the names, places and agreements that come up.",
      },
      { type: "h3", text: "6. Use past papers last" },
      {
        type: "p",
        text: "[FPSC past papers](/past-papers/fpsc) are most useful once your basics are strong. Solve them like a real test, with a timer, and check where you lose marks.",
      },
      {
        type: "p",
        text: "**A common mistake:** many students only read the correct option and skip the other three. Look at the wrong options too. In a later paper, one of them often becomes the right answer to a different question.",
      },
    ],
  },
  {
    id: "more-fpsc-preparation",
    title: "More FPSC preparation on PakLearners",
    blocks: [
      {
        type: "ul",
        items: [
          "[FPSC exam guide](/government-exams/fpsc): how FPSC recruitment works, eligibility basics and the selection process.",
          "[FPSC past papers](/past-papers/fpsc): real question styles from earlier tests.",
          "[FPSC online tests](/online-tests/fpsc): timed practice with instant results.",
          "[CSS exam in Pakistan guide](/government-exams/css): if you are aiming for the CSS competitive exam.",
          "[Daily current affairs](/current-affairs/daily): short daily updates for the current affairs section.",
          "[FPSC written test preparation guide](/blog/fpsc-written-test-october-2026-preparation-guide): a step-by-step plan for the written stage.",
          "[FPSC subject-wise preparation hub](/blog/fpsc-october-2026-test-subject-wise-preparation-hub): what to study in each subject.",
          "[FPSC vs PPSC vs KPPSC compared](/blog/fpsc-vs-ppsc-vs-kppsc-public-service-commissions-pakistan): which commission suits your goals.",
        ],
      },
    ],
  },
];

/** Subject grid: real category slugs. MCQ counts are not shown because they change. */
export const fpscSubjects = [
  { name: "General Knowledge MCQs", path: "/category/general-knowledge", note: "World, organisations, capitals and events" },
  { name: "Pakistan Studies MCQs", path: "/category/pak-study", note: "History, constitution and geography" },
  { name: "Islamic Studies MCQs", path: "/category/islamic-studies", note: "Beliefs, Seerah and Islamic history" },
  { name: "Everyday Science MCQs", path: "/category/everyday-science", note: "Body, diseases, physics and space" },
  { name: "English MCQs", path: "/category/english", note: "Grammar, vocabulary and usage" },
  { name: "Computer Science MCQs", path: "/category/computer-science", note: "Computing basics and MS Office" },
  { name: "Pakistan Current Affairs MCQs", path: "/category/pak-current-affairs", note: "National news and updates" },
  { name: "Pak Study 1000 Important MCQs", path: "/category/pak-study-1000-mcqs", note: "Most repeated Pakistan Studies MCQs" },
  { name: "Islamic Studies 1000 Important MCQs", path: "/category/islamic-study-1000-mcqs", note: "Most repeated Islamiat MCQs" },
];

/**
 * 10 REAL MCQs copied from the PakLearners database (approved, /api/mcqs/all, pulled 10 Dec 2026).
 * Only whitespace/line breaks were normalised. `id` is the MongoDB _id for traceability.
 * Answers were spot-checked; see MANUAL_TODO.md.
 */
export const fpscSampleMcqs = [
  {
    id: "6a48ccf81126aada62ca6dee",
    subject: "General Knowledge",
    question: "Singapore was separated from which Country in 1965?",
    options: ["Japan", "Malaysia", "Brunei Darussalam", "None of the Above"],
    answer: "Malaysia",
  },
  {
    id: "6a48ccf91126aada62ca7772",
    subject: "General Knowledge",
    question: "Red sea is between?",
    options: ["Arabia and Africa", "Germany and Scandinavia", "China and Japan", "Turkey and Russia"],
    answer: "Arabia and Africa",
  },
  {
    id: "6a48ccf91126aada62ca7716",
    subject: "General Knowledge",
    question: "The Headquarter of Amnesty International is in?",
    options: ["Paris", "London", "Geneva", "Riyadh"],
    answer: "London",
  },
  {
    id: "6a49f7881126aada62ca904b",
    subject: "Pakistan Studies",
    question: "The old name of Khyber-Pakhtunkhwa was?",
    options: ["NWFP", "Pukhtonabad", "Pukhtunistan", "Khyber"],
    answer: "NWFP",
  },
  {
    id: "6a49f7881126aada62ca8ab0",
    subject: "Pakistan Studies",
    question: "Quaid-e-Azam Solar Park Situated in which City?",
    options: ["Multan", "Bahawalpur", "Lahore", "Faisalabad"],
    answer: "Bahawalpur",
  },
  {
    id: "6a49f7881126aada62ca9019",
    subject: "Pakistan Studies",
    question: "The famous Nili Ravi of sahiwal is?",
    options: ["Camel", "Buffalo", "Cow", "Horse"],
    answer: "Buffalo",
  },
  {
    id: "6a5f42297048454d4d870e1f",
    subject: "Islamic Studies",
    question: "Ghazwa-e-Badr occurred in?",
    options: ["2 Hijrah", "3 Hijrah", "4 Hijrah", "5 Hijrah"],
    answer: "2 Hijrah",
  },
  {
    id: "6a5f41e87048454d4d87074d",
    subject: "Islamic Studies",
    question: "Which is the second month of Islamic Calendar?",
    options: ["Rabi-ul-Awwal", "Rajab", "Safar", "None of these"],
    answer: "Safar",
  },
  {
    id: "6a49f6c61126aada62ca845b",
    subject: "Everyday Science",
    question: "Ozone layer protects the Earth from radiations from the Sun.",
    options: ["microwaves", "infrared", "X-rays", "ultraviolet"],
    answer: "ultraviolet",
  },
  {
    id: "6a49f6c61126aada62ca8540",
    subject: "Everyday Science",
    question: "The photo-receptors in the eye are present in?",
    options: ["Cornea", "Retina", "Iris", "Sclera"],
    answer: "Retina",
  },
];

/** Visible FAQ. FAQPage JSON-LD uses this exact array. */
export const fpscMcqsFaqs = [
  {
    q: "Are these FPSC MCQs free?",
    a: "Yes. Every MCQ, subject bank and sample question on this page is free to use, and you do not need to pay to practise. Spend your money on a good newspaper instead. And if any website asks you to pay for so-called leaked FPSC papers, stay away from it.",
  },
  {
    q: "Which subjects should I start with for FPSC?",
    a: "Start with general knowledge and Pakistan Studies, because they appear in most general FPSC tests and take the longest to build. Add Islamic Studies and everyday science next. Keep English and current affairs running on the side every day. Then check your post's syllabus in the FPSC advertisement and add the job-specific subject.",
  },
  {
    q: "Are these the exact questions that come in FPSC tests?",
    a: "No. These are practice MCQs from the PakLearners question bank, not official FPSC papers. Some facts do repeat across government tests, so regular practice helps, but you should not expect the same wording. Use our FPSC past papers to see how real questions have been framed before.",
  },
  {
    q: "How many MCQs should I solve daily for FPSC?",
    a: "Quality matters more than a big number. A steady routine of a few focused sets a day, with every wrong answer noted and revised, works better than rushing through hundreds of questions. Increase the number slowly as test day comes closer, and switch to full timed tests in the last few weeks.",
  },
  {
    q: "Where can I find FPSC past papers?",
    a: "You can find FPSC past papers on PakLearners, arranged so you can practise them like real tests. Solve them after your basics are strong, with a timer running. For official notices, syllabus and advertisements, always check the FPSC website, fpsc.gov.pk, directly.",
  },
];

export const fpscMcqsDisclaimer =
  "PakLearners is an independent study aid and is not the official website of the Federal Public Service Commission. Questions on this page are for practice only. For the latest advertisements, syllabus, test dates and rules, check the [official FPSC website](https://www.fpsc.gov.pk).";
