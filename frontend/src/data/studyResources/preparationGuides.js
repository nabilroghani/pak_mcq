/** /study-resources/preparation-guides — hub of real guide pages, blog posts and guide PDFs. */
export const preparationGuides = {
  slug: "preparation-guides",
  path: "/study-resources/preparation-guides",
  crumb: "Preparation Guides",
  meta: {
    h1: "Government Exam Preparation Guides",
    title: "Government Exam Preparation Guides",
    description:
      "Preparation guides for government exams in Pakistan: CSS, PMS, KPPSC, OTS and matric-level jobs, plus FPSC and KPPSC articles and free PDF study plans.",
    dateModified: "2026-12-10",
  },
  eyebrow: "CSS · PMS · KPPSC · FPSC · OTS",
  intro: [
    "A preparation guide is a map, not a book. It tells you what your exam looks like, which stage comes first and where to spend your hours. Most students skip this step. Read one before you buy anything, because the right book depends on the exam.",
    "Each guide below covers one exam or one stage. Some are full pages on this site, some are articles, and most have a PDF you can keep. Pick the one that matches the post you are applying for, read it once fully, then use it as a checklist every few weeks.",
    "Two warnings. Guides for different exams overlap, but they are not the same: a CSS plan will not fit a KPPSC Assistant test, so check the [syllabus](/study-resources/syllabus) for your post. And a guide never replaces the official advertisement. When the two differ, the advertisement wins. Once your plan is set, move on to [MCQs](/mcqs) and [past papers](/past-papers)."
  ],
  sections: [
    {
      id: "main-guides",
      title: "Start with the guide for your exam",
      blocks: [
        {
          type: "ul",
          items: [
            "[CSS exam guide](/government-exams/css) for the federal superior services.",
            "[PMS exam guide](/government-exams/pms) for provincial management service.",
            "[KPPSC preparation guide](/government-exams/kppsc/preparation) with an 8-week plan.",
            "[Matric level jobs guide](/government-exams/matric-level-jobs) for 10th class candidates.",
            "Articles: [how to prepare for KPPSC exams in 2026](/blog/how-to-prepare-for-kppsc-exams-2026), [FPSC written test preparation](/blog/fpsc-written-test-october-2026-preparation-guide) and [CSS MPT 2027 preparation](/blog/css-mpt-2027-date-format-preparation-guide).",
          ],
        },
      ],
    },
    {
      id: "how-to-use",
      title: "How to use this section",
      blocks: [
        {
          type: "ol",
          items: [
            "Open the guide for your exam and read it start to finish once.",
            "Download its PDF and mark the steps you have done.",
            "Come back to it every few weeks to check you are on track.",
          ],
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
            "Reading five guides for five exams and following none.",
            "Using an old guide without checking the date or the new advertisement.",
            "Treating a guide as study material instead of a plan.",
          ],
        },
      ],
    },
  ],
  listTitle: "All preparation guides and articles",
  listIntro: "Guide pages, articles and PDF study plans on PakLearners, newest first.",
  emptyNote: "More guides are added regularly.",
  faqs: [
    {
      "q": "Which preparation guide should I read first?",
      "a": "The one for the exam you are actually applying for. If you have not chosen yet, read the government exams overview, pick a target, and then open its guide. Reading guides for every exam at once only spreads your time thin and delays real practice."
    },
    {
      "q": "Can I prepare for CSS and PMS with one plan?",
      "a": "The core subjects overlap, so much of your reading serves both exams. The papers, optional subjects and provincial content differ, though. Keep one main plan, then add the parts only one exam needs after you have compared both official syllabuses side by side."
    },
    {
      "q": "Are the dates in these guides official?",
      "a": "Only where a guide quotes an official notice, and even then the commission can change it later. Always confirm dates, fees and eligibility on the commission's website or in the advertisement before acting on them. Our guides show their last-updated date for this reason."
    },
    {
      "q": "Do the guides have downloadable versions?",
      "a": "Most do. The PDF versions include a printable sheet, such as a study planner, tracker or checklist. They appear in the list below with a download label, and each one links back to the online page it came from, so you can check for updates."
    }
  ],
  disclaimer: "PakLearners is a study aid. Confirm exam rules, dates and syllabus in the official advertisement.",
  pdf: {
    path: "/downloads/preparation-guides-tracker.pdf",
    title: "Preparation guides list with reading tracker (PDF)",
    description: "This page as a PDF, with a tracker for the guides you are following.",
    buttonLabel: "Download Guides Tracker (PDF)",
    sheet: {
      title: "Printable Guide Reading Tracker",
      note: "List the guides for your exam. Note the actions each one asks you to take, and tick them off.",
      cols: ["Guide", "Exam / post", "Read fully?", "Actions to take", "Done"],
      rows: Array(8).fill(""),
    },
  },
};
