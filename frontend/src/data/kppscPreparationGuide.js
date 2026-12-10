/**
 * Single source of truth for /government-exams/kppsc/preparation
 * (visible content, FAQ JSON-LD and the PDF download).
 *
 * This page is the preparation HUB: it summarises the KPPSC blog posts and links to them
 * rather than copying them.
 * FACT SAFETY: no marks, number of questions, dates, fees or specific facts about KP.
 * Every factual statement is listed in MANUAL_TODO.md.
 */

export const kppscPreparationMeta = {
  path: "/government-exams/kppsc/preparation",
  h1: "KPPSC Preparation Guide: Study Plan, Subjects and Practice",
  // Layout template appends " | PakLearners".
  title: "KPPSC Preparation: 8-Week Plan & Subjects",
  description:
    "KPPSC preparation made simple: read your post's syllabus, cover core subjects and KP affairs, follow an 8-week study plan and practise with MCQs and tests.",
  datePublished: "2026-08-01",
  dateModified: "2026-12-10",
  dateModifiedLabel: "10 December 2026",
  pdfPath: "/downloads/kppsc-8-week-study-plan.pdf",
};

export const kppscPreparationIntro = [
  "Good KPPSC preparation starts with one question: which post are you applying for? Once you know that, the work becomes simple: learn the core subjects, give Khyber Pakhtunkhwa affairs proper time and practise until timed tests feel normal. Below you get the subject list, an 8-week plan you can print, a practice method and links to every KPPSC resource on PakLearners.",
];

export const kppscPreparationSections = [
  {
    id: "understand-your-post",
    title: "Start here: understand your post",
    blocks: [
      {
        type: "p",
        text: "KPPSC does not use one paper for everyone. General posts usually get an objective screening test. PMS-type posts have long written papers. Technical and department-specific posts add questions from the subject of the job. A doctor, an engineer and an Assistant may sit tests that look nothing alike.",
      },
      {
        type: "p",
        text: "So before you buy a single book, open the [KPPSC syllabus by post type](/government-exams/kppsc/syllabus) and the advertisement for your post. If you have not chosen a post yet, the [KPPSC jobs page](/government-exams/kppsc/jobs) shows what is open, and the [KPPSC eligibility guide](/government-exams/kppsc/eligibility) helps you check you qualify.",
      },
    ],
  },
  {
    id: "core-subjects",
    title: "Core subjects most KPPSC tests share",
    blocks: [
      {
        type: "p",
        text: "Whatever the post, most general KPPSC tests draw on the same base. Build these first:",
      },
      {
        type: "ul",
        items: [
          "[General knowledge MCQs](/category/general-knowledge)",
          "[Pakistan Studies MCQs](/category/pak-study)",
          "[Islamic Studies MCQs](/category/islamic-studies)",
          "[Pakistan current affairs MCQs](/category/pak-current-affairs)",
          "[English MCQs](/category/english)",
          "[Everyday science MCQs](/category/everyday-science)",
          "[Mathematics](/category/math) and [computer](/category/computer-science), for posts that list them",
          "Khyber Pakhtunkhwa affairs (see the next section)",
        ],
      },
      {
        type: "p",
        text: "The weight of each subject changes by post. Your syllabus decides where to spend more time, so check the latest KPPSC advertisement before you plan the hours.",
      },
    ],
  },
  {
    id: "kp-affairs",
    title: "Khyber Pakhtunkhwa affairs: the part students ignore",
    blocks: [
      {
        type: "p",
        text: "Students from KP often assume they already know their province. Then a test asks about a district, an institution or a recent provincial decision, and they guess. Treat KP affairs as a proper subject with its own notebook.",
      },
      {
        type: "ul",
        items: [
          "**History:** the main periods and movements, and the people linked to them.",
          "**Geography:** rivers, passes, mountain ranges and the location of districts.",
          "**Districts and divisions:** learn them on a map, not from a list.",
          "**Institutions:** universities, provincial bodies and major organisations in the province.",
          "**Provincial government:** how it is structured, and who holds key offices right now.",
          "**Current developments:** projects, policies and events in KP over the last year.",
        ],
      },
      {
        type: "p",
        text: "Make your notes from reliable sources: official provincial websites and good newspapers. Then test yourself with the [KPPSC KP affairs online test](/government-exams/kppsc/online-tests/subject/kp-affairs).",
      },
    ],
  },
  {
    id: "study-plan",
    title: "A simple 8-week study plan",
    blocks: [
      {
        type: "p",
        text: "This plan assumes about three hours a day. If your test is further away, stretch each block. If it is closer, shorten them, but keep the order.",
      },
      {
        type: "table",
        head: ["Weeks", "Focus", "What to do"],
        rows: [
          ["1–2", "Syllabus and basics", "Read the ad and syllabus for your post. Collect books and notes. Start English grammar and a daily newspaper."],
          ["3–4", "Core subjects", "Cover GK, Pakistan Studies, Islamic Studies and everyday science topic by topic. Start your KP affairs notebook."],
          ["5–6", "MCQs and current affairs", "Daily topic-wise MCQs. Build current affairs notes for Pakistan, the world and KP."],
          ["7", "Past papers", "Solve KPPSC past papers for your post or similar posts. Note every repeated question."],
          ["8", "Mocks and revision", "Full timed tests every other day. Revise your wrong-answer list and KP affairs notes."],
        ],
      },
    ],
  },
  {
    id: "how-to-practise",
    title: "How to practise",
    blocks: [
      {
        type: "p",
        text: "Practise in three layers. First, topic-wise MCQs from the [KPPSC MCQs bank](/mcqs/kppsc) while you are still learning a subject. Second, timed tests on the [KPPSC online tests page](/government-exams/kppsc/online-tests) once a subject is covered. Third, full [KPPSC past papers](/past-papers/kppsc) to see the real level.",
      },
      {
        type: "p",
        text: "Keep a wrong-answer register. Every question you miss goes in it with the right answer. Read it twice a week. Questions that appear again and again in past papers get a star and go into your final revision.",
      },
    ],
  },
  {
    id: "common-mistakes",
    title: "Common mistakes",
    blocks: [
      {
        type: "ul",
        items: [
          "**Starting without the post syllabus.** Weeks go into subjects your test may not include.",
          "**Ignoring provincial affairs.** KP questions are where local candidates should score easily, yet many lose marks there.",
          "**Only reading, never testing.** Reading feels productive. Without MCQs and timed tests, you will not know your weak spots until the exam.",
          "**Leaving current affairs to the last week.** A year of news cannot be crammed in seven days. Read the paper daily from week one.",
          "**Solving past papers once and never reviewing them.** The value is in the review. Go back to every paper you solved and study the questions you got wrong.",
        ],
      },
    ],
  },
  {
    id: "more-guides",
    title: "More guides",
    blocks: [
      {
        type: "p",
        text: "These articles go deeper on specific parts of KPPSC preparation:",
      },
      {
        type: "ul",
        items: [
          "[How to prepare for KPPSC exams in 2026](/blog/how-to-prepare-for-kppsc-exams-2026): a longer walk-through of planning your preparation from the advertisement to the test day.",
          "[KPPSC past papers and MCQs: how to practise](/blog/kppsc-past-papers-mcqs-preparation): practice methods, error analysis and a weekly practice routine.",
          "[KPPSC PMS Officer written exam 2026](/blog/kppsc-pms-officer-written-exam-2026-schedule-preparation): the paper-wise schedule and preparation for the PMS written exam.",
          "[KPPSC eligibility criteria](/government-exams/kppsc/eligibility): check qualification, age and domicile before you apply.",
          "[KPPSC test schedule](/government-exams/kppsc/test-schedule): test dates as KPPSC announces them.",
          "[PMS exam guide](/government-exams/pms): how the provincial management service exam works.",
        ],
      },
    ],
  },
];

/** Visible FAQ. FAQPage JSON-LD uses this exact array. */
export const kppscPreparationFaqs = [
  {
    q: "How long does KPPSC preparation take?",
    a: "For a general post, two to three months of steady daily study is a reasonable target if your basics are fine. If you are weak in English or have been out of studies for years, give yourself longer. PMS-type written exams usually need several months more than an objective test.",
  },
  {
    q: "Which subjects should I start with?",
    a: "Start with the subjects that appear in almost every general KPPSC test and take longest to build: English, Pakistan Studies and general knowledge. Begin your daily newspaper habit on the first day too. Leave subject-specific portions until the base is in place, unless your post is mainly technical.",
  },
  {
    q: "Are past papers enough for KPPSC?",
    a: "No. Past papers show you the level and the repeated topics, but tests also include new questions every time. Use them alongside proper subject study and current affairs. A candidate who only memorises past papers usually struggles with the fresh part of the paper.",
  },
  {
    q: "How important is Khyber Pakhtunkhwa affairs?",
    a: "For KPPSC it matters more than most students think. Provincial questions are a natural part of a provincial commission's test, and the interview panel may ask about your district and province as well. Give it a regular slot every week instead of a quick read at the end.",
  },
  {
    q: "How many MCQs should I solve per day?",
    a: "Quality beats quantity. Around 50 to 100 well-checked MCQs a day is a workable range for most students, as long as you read the explanation for every wrong answer. Solving 300 quickly without reviewing mistakes teaches very little. Increase the number only when your accuracy holds.",
  },
  {
    q: "How should I use the online tests?",
    a: "Use them after you finish a topic, not before. Take a subject test to check yourself, then note the questions you missed in your wrong-answer register. In the last weeks, take full tests under exam conditions: one sitting, a timer and no phone.",
  },
];

export const kppscPreparationDisclaimer =
  "PakLearners is a study aid, not an official KPPSC website. Syllabus, test pattern, dates and posts are set in each KPPSC advertisement and can change. Confirm the details for your post on the [official KPPSC website](https://www.kppsc.gov.pk).";

export const kppscPreparationQuickLinks = [
  { name: "KPPSC eligibility guide", path: "/government-exams/kppsc/eligibility" },
  { name: "KPPSC syllabus", path: "/government-exams/kppsc/syllabus" },
  { name: "KPPSC MCQs", path: "/mcqs/kppsc" },
  { name: "KPPSC past papers", path: "/past-papers/kppsc" },
  { name: "KPPSC online tests", path: "/government-exams/kppsc/online-tests" },
  { name: "KPPSC test schedule", path: "/government-exams/kppsc/test-schedule" },
  { name: "Daily current affairs", path: "/current-affairs/daily" },
  { name: "PMS exam guide", path: "/government-exams/pms" },
];

export const kppscPreparationUi = {
  crumb: "Preparation",
  eyebrow: "KPPSC · Study plan · Subjects · Practice",
  faqTitle: "KPPSC preparation FAQs",
  resourcesTitle: "KPPSC Resources",
  downloadLabel: "Download 8-Week Study Plan (PDF)",
  downloadNote:
    "Download this guide as a free PDF, with a printable 8-week planner and a wrong-answer register.",
  primary: { name: "KPPSC Eligibility", path: "/government-exams/kppsc/eligibility" },
  secondary: { name: "KPPSC Online Tests", path: "/government-exams/kppsc/online-tests" },
};

export const kppscPreparationGuide = {
  meta: kppscPreparationMeta,
  intro: kppscPreparationIntro,
  sections: kppscPreparationSections,
  faqs: kppscPreparationFaqs,
  disclaimer: kppscPreparationDisclaimer,
  quickLinks: kppscPreparationQuickLinks,
  ui: kppscPreparationUi,
};
