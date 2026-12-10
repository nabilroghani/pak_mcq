/** /study-resources — static text. The item list comes from @/lib/studyResources (real items only). */
export const hub = {
  slug: "hub",
  path: "/study-resources",
  crumb: null,
  meta: {
    h1: "Study Resources for Government Exams in Pakistan",
    title: "Study Resources for Govt Exams in Pakistan",
    description:
      "Free study resources for government exams in Pakistan: preparation guides, syllabus links, exam tips, interview advice, study notes and PDF downloads.",
    dateModified: "2026-12-10",
  },
  eyebrow: "Guides · Notes · Syllabus · Books · Tips",
  intro: [
    "Most students do not fail a government test because material is missing. They fail because they have too much of it, collected from too many places, with no order. This section puts PakLearners' study material in one place and tells you what to open first.",
    "Everything listed here is real: guide pages on this site, our blog articles, PDF downloads you can keep on your phone, and any books in our library. Each item shows the exam it belongs to and when it was last updated, so you can tell fresh material from old.",
    "Starting from zero? Read the guide for your exam on the [government exams page](/government-exams), check its syllabus, and only then pick books and notes. Practice comes next: [MCQs by exam and subject](/mcqs), [past papers](/past-papers) and timed [online tests](/online-tests). Follow [current affairs](/current-affairs) from the first week, and keep an eye on [latest government jobs](/jobs) so you know which test you are preparing for.",
  ],
  sections: [
    {
      id: "six-sections",
      title: "The six sections, in plain words",
      blocks: [
        {
          type: "ul",
          items: [
            "[Study notes](/study-resources/study-notes): how to keep short notes and test them the same day with subject MCQ banks.",
            "[Preparation guides](/study-resources/preparation-guides): exam-by-exam plans for CSS, PMS, KPPSC, OTS and more.",
            "[Interview preparation](/study-resources/interview-preparation): what to prepare once you clear the written test.",
            "[Books and PDFs](/study-resources/books): free PakLearners PDFs and the books in our library.",
            "[Syllabus](/study-resources/syllabus): where to find the official syllabus for each commission.",
            "[Exam tips](/study-resources/exam-tips): time management, careful guessing and an exam-day routine.",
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
            "Pick your exam and read its preparation guide first.",
            "Download the syllabus from the official advertisement and keep it next to you.",
            "Choose one book or set of notes per subject. No more.",
            "Test every topic with MCQs the same day you study it.",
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
            "Downloading every PDF you find and finishing none of them.",
            "Studying from material for a different exam or an older year without checking the date.",
            "Leaving practice tests for the end, when there is no time left to fix weak areas.",
          ],
        },
      ],
    },
  ],
  listTitle: "Latest study material",
  listIntro: "Guides, articles and PDFs on PakLearners, newest first.",
  emptyNote: "More material is added regularly.",
  faqs: [
    {
      q: "Are the study resources on PakLearners free?",
      a: "Yes. The guides, articles and PakLearners PDF downloads listed here are free to read and download. You do not need an account to open them. If you find a link that does not work, tell us through the Contact page so we can fix it.",
    },
    {
      q: "Which resource should I open first?",
      a: "Open the preparation guide for the exam you are applying for. It explains the stages and points you to the right syllabus and practice pages. Books, notes and tips make far more sense once you know what your own test covers.",
    },
    {
      q: "How often is new material added?",
      a: "There is no fixed schedule. Material is added as guides are written and checked, and each item shows its last-updated date. Look at the dates before you rely on anything, especially for exam rules and current affairs. Older items can still be useful, but double-check anything time-sensitive.",
    },
    {
      q: "Can I study offline?",
      a: "Yes. Most guides have a free PDF version with a printable sheet, such as a study planner or checklist. Download the ones for your exam, keep them on your phone, and print the sheets you want to fill in by hand.",
    },
  ],
  disclaimer:
    "PakLearners is a study aid, not an official website of any commission or testing service. Exam rules, syllabus and dates come from the official advertisement.",
  pdf: {
    path: "/downloads/study-resources-guide.pdf",
    title: "Study resources guide with weekly timetable (PDF)",
    description: "This page as a PDF, with a printable weekly study timetable.",
    buttonLabel: "Download Study Resources Guide (PDF)",
    sheet: {
      title: "Printable Weekly Study Timetable",
      note: "Exam: ____________________  Week starting: ____________",
      cols: ["Day", "Main subject / topic", "MCQs practised", "Revision", "Current affairs read", "Done"],
      rows: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    },
  },
};
