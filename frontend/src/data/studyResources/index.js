/** Registry of upgraded /study-resources pages (static text + PDF). Pages not listed here keep the old hub layout. */
import { hub } from "./hub";
import { studyNotes } from "./studyNotes";

export const studyResourcePages = {
  hub,
  "study-notes": studyNotes,
};
