/** /study-resources/study-notes — static text. List = real DB subject banks (no notes collection exists yet). */
export const studyNotes = {
  slug: "study-notes",
  path: "/study-resources/study-notes",
  crumb: "Study Notes",
  meta: {
    h1: "Study Notes for Government Job Tests",
    title: "Study Notes for Government Job Tests",
    description:
      "How to make and use study notes for government job tests in Pakistan: read a topic, then solve MCQs on it the same day. Subject banks and a notes template.",
    dateModified: "2026-12-10",
  },
  eyebrow: "Notes · Subject MCQ banks · Same-day practice",
  intro: [
    "Notes only help if you test them. A page of neat notes that you never check against MCQs gives a false feeling of progress. Keep them short, in your own words, one topic per page. Long notes are just a second copy of the book.",
    "A simple method works well. Read one topic in the morning and write five to ten lines on it. The same evening, solve MCQs on that topic and add every question you got wrong to the bottom of the page. A week later, read only those bottom lines. That is your revision.",
    "Below are the subject MCQ banks you can pair with your notes, including [general knowledge](/category/general-knowledge), [Pakistan Studies](/category/pak-study), [Islamic Studies](/category/islamic-studies), [everyday science](/category/everyday-science) and [Pakistan current affairs](/category/pak-current-affairs). Each shows how many questions it holds right now. Start with your weakest subject. For a subject-wise plan, open the [preparation guides](/study-resources/preparation-guides); for practice at exam level, use [past papers](/past-papers)."
  ],
  sections: [
    {
      id: "how-to-use",
      title: "How to use this section",
      blocks: [
        {
          type: "ol",
          items: [
            "Choose a subject from your [syllabus](/study-resources/syllabus).",
            "Study one topic and write short notes.",
            "Solve MCQs on it from the matching bank below the same day.",
            "Revise only your wrong answers each weekend, then take a timed [online test](/online-tests).",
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
            "Copying whole chapters instead of writing short points.",
            "Making notes for months before solving a single MCQ.",
            "Keeping notes for subjects your test does not include.",
          ],
        },
      ],
    },
  ],
  listTitle: "Subject MCQ banks to pair with your notes",
  listIntro:
    "We have no downloadable study notes in our library yet, so this list shows the subject MCQ banks that currently have questions.",
  emptyNote: "More material is added regularly.",
  faqs: [
    {
      "q": "Should I make my own notes or download ready-made ones?",
      "a": "Your own notes are better for revision because writing them forces you to think about the topic. Ready-made notes can be a starting point, but cut them down to your own short points before you rely on them. Whatever you use, test it with MCQs the same day you read it."
    },
    {
      "q": "How long should notes for one topic be?",
      "a": "Usually one page or less per topic. If a topic needs more, split it into smaller topics with their own pages. Long notes take nearly as much time to revise as the book itself, which defeats the whole point of making them in the first place."
    },
    {
      "q": "Why are some subject banks missing from the list?",
      "a": "The list only shows subject banks that have questions in our database right now. Banks for subjects such as English, maths or computer will appear automatically once questions are added. Meanwhile, use past papers and your textbook for those subjects."
    },
    {
      "q": "When should I revise my notes?",
      "a": "Read the wrong-answer lines at the bottom of each page once a week. In the last two or three weeks before the test, go through all your notes once more. Re-reading every page daily is not needed and usually leaves less time for practice."
    }
  ],
  disclaimer: "PakLearners is a study aid. Check your syllabus in the official advertisement before choosing what to make notes on.",
  pdf: {
    path: "/downloads/study-notes-template.pdf",
    title: "Study notes method with printable topic sheets (PDF)",
    description: "The same-day notes and MCQ method, with printable topic note sheets.",
    buttonLabel: "Download Notes Template (PDF)",
    sheet: {
      title: "Printable Topic Note Sheet",
      note: "Use one row per topic. Write wrong-answer questions in the last column and revise them weekly.",
      cols: ["Subject", "Topic", "Key points (5–10 lines)", "MCQs solved / correct", "Wrong answers to revise"],
      rows: Array(10).fill(""),
    },
  },
};
