/** Registry of upgraded /study-resources pages (static text + PDF). Pages not listed here keep the old hub layout. */
import { hub } from "./hub";
import { studyNotes } from "./studyNotes";
import { preparationGuides } from "./preparationGuides";
import { interviewPreparation } from "./interviewPreparation";
import { books } from "./books";
import { syllabus } from "./syllabus";
import { examTips } from "./examTips";

export const studyResourcePages = {
  hub,
  "study-notes": studyNotes,
  "preparation-guides": preparationGuides,
  "interview-preparation": interviewPreparation,
  books,
  syllabus,
  "exam-tips": examTips,
};
