/** /study-resources/books — list = DB books (study material only) + PakLearners PDFs in /public/downloads. */
export const books = {
  slug: "books",
  path: "/study-resources/books",
  crumb: "Books & PDFs",
  meta: {
    h1: "Recommended Books and PDFs for Government Exams",
    title: "Books and PDFs for Government Exams",
    description:
      "Books and free PDFs for government exams in Pakistan: PakLearners study guides to download, books in our library and how to pick one book per subject.",
    dateModified: "2026-12-10",
  },
  eyebrow: "Free PDFs · Library · Choosing books",
  intro: [
    "Buying more books will not make you pass. Finishing the right ones will. Be strict with yourself about this. A shelf full of half-read guides is the most common sight in a struggling candidate's room, and it usually belongs to someone who started practising too late.",
    "This page lists the free PDFs published by PakLearners and any study books in our library. Every PDF is a guide written for this site, with a printable sheet at the end, and links back to its online page. We do not list scanned copies of commercial books.",
    "Before you buy anything, read the [syllabus](/study-resources/syllabus) and the [preparation guide](/study-resources/preparation-guides) for your exam. Then pick one book per subject and pair it with practice from the [MCQs section](/mcqs), [past papers](/past-papers) and [online tests](/online-tests). For general knowledge, a daily paper and our [current affairs](/current-affairs) section keep you up to date. Then stop shopping and start reading."
  ],
  sections: [
    {
      id: "choosing-books",
      title: "How to choose a book",
      blocks: [
        {
          type: "ul",
          items: [
            "**Latest edition:** current affairs and general knowledge change every year. Check the printing year.",
            "**One book per subject:** finish it, then fill gaps with [general knowledge MCQs](/category/general-knowledge) and past papers.",
            "**Do not collect too many:** three unfinished books teach less than one finished book.",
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
            "Download the PDF guide for your exam.",
            "Use its printable sheet to plan your weeks.",
            "Fill in the book planner from this page's PDF and stick to it.",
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
            "Studying from an old edition for current affairs.",
            "Switching books halfway because a friend recommended another.",
            "Downloading copyrighted PDFs from random groups that may be outdated or incomplete.",
          ],
        },
      ],
    },
  ],
  listTitle: "Books and PDFs available now",
  listIntro: "PakLearners PDF guides and library books, newest first.",
  emptyNote: "More material is added regularly.",
  copyright: "Only use material you have the right to download. Report any problem via the [Contact page](/contact).",
  faqs: [
    {
      "q": "Are these PDFs free to download?",
      "a": "Yes. The PakLearners PDFs listed here are free. Each is a printable version of a guide on this site, written by our team, so you are welcome to share it with friends preparing for the same exam. No sign-up is needed to download."
    },
    {
      "q": "Which book is best for general knowledge?",
      "a": "There is no single best book. Choose a recent edition from a known publisher, check it covers your syllabus, and stay with it. Then use MCQ banks and past papers to test what the book taught you. Do not buy a second GK book until the first is finished."
    },
    {
      "q": "Why don't you list famous exam books as PDFs?",
      "a": "Most commercial books are copyrighted, and sharing scanned copies is not allowed. We only list material we have the right to share. If you want a commercial book, buy it from the publisher or a bookshop, and you also get the latest edition."
    },
    {
      "q": "How many books should I study for one test?",
      "a": "Usually one per subject on your syllabus, plus current affairs from a newspaper. Spend the rest of your time on MCQs and past papers. If you are still searching for books a month before the test, stop and start practising."
    }
  ],
  disclaimer: "PakLearners is a study aid. Book choices are suggestions only; follow the syllabus in your official advertisement.",
  pdf: {
    path: "/downloads/books-study-planner.pdf",
    title: "Book selection tips with printable book planner (PDF)",
    description: "How to choose books, with a printable planner for one book per subject.",
    buttonLabel: "Download Book Planner (PDF)",
    sheet: {
      title: "Printable Book Planner",
      note: "One book per subject. Write the edition or year, and track chapters as you finish them.",
      cols: ["Subject", "Book / source", "Edition / year", "Chapters total", "Chapters done", "Finished?"],
      rows: Array(8).fill(""),
    },
  },
};
