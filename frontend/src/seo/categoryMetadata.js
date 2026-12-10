import { buildPageMetadata } from "@/seo/buildPageMetadata";
import { gkPage } from "@/data/gkCategoryContent";

/** Max length of the page-specific part of the title; the layout appends " | PakLearners" (14 chars). */
const TITLE_BASE_MAX = 46;

function fitTitle(...candidates) {
  return candidates.find((t) => t.length <= TITLE_BASE_MAX) || candidates[candidates.length - 1].slice(0, TITLE_BASE_MAX).trim();
}

const n = (count) => count.toLocaleString("en-US");

/**
 * Hand-written metadata for high-value or easily confused categories (round 2).
 * title: page-specific part (layout adds " | PakLearners"); description: 120–155 chars.
 * The "(1000)" collections are worded as separate quick-revision sets so they do not
 * compete with their full parent banks.
 */
const CATEGORY_META = {
  // Main GK hub; copy lives in data/gkCategoryContent.js. Page N falls back to "General Knowledge MCQs – Page N".
  "general-knowledge": {
    title: gkPage.title,
    description: (t) => (t > 0 ? gkPage.description(t) : null),
  },
  "general-knowledge-1000-mcqs": {
    title: "General Knowledge 1000 MCQs – Revision Set",
    description: () =>
      "General Knowledge 1000 MCQs: a short revision set, separate from the full GK bank. Questions are being added; practise the full GK bank meanwhile.",
  },
  "everyday-science-important-1000-mcqs": {
    title: "Everyday Science 1000 Important MCQs",
    description: () =>
      "Everyday Science 1000 important MCQs: a quick revision set, separate from the full science bank. Questions are being added; practise the full bank now.",
  },
  "pak-world-affairs-1000-mcqs": {
    title: "Pak & World Affairs 1000 Important MCQs",
    description: () =>
      "Pak and World Affairs 1000 important MCQs: a quick revision set for current affairs papers. Questions are being added; see current affairs pages meanwhile.",
  },
  "computer-science-1000-mcqs": {
    title: "Computer Science 1000 Important MCQs",
    description: () =>
      "Computer Science 1000 important MCQs: a revision set on computing basics and MS Office. Questions are being added; practise other subject banks meanwhile.",
  },
  "current-federal-ministers": {
    title: "Current Federal Ministers of Pakistan MCQs",
    description: () =>
      "Current federal ministers of Pakistan MCQs for current affairs and GK papers. Questions are being added; meanwhile practise the General Knowledge MCQ bank.",
  },
  "countries-and-capitals": {
    title: "Countries and Capitals MCQs – World GK",
    description: () =>
      "Countries and capitals MCQs for world General Knowledge in FPSC, PPSC and NTS tests. Questions are being added; meanwhile practise the full GK MCQ bank.",
  },
  "pak-current-affairs": {
    title: "Pakistan Current Affairs MCQs with Answers",
    description: () =>
      "Pakistan current affairs MCQs with answers for FPSC, PPSC and KPPSC tests. Questions are being added; meanwhile follow the daily current affairs page.",
  },
};

/**
 * Metadata for /category/[slug] built from server data (see lib/categoryPage.js).
 * Paginated pages are self-canonical; empty categories are noindex,follow.
 */
export function buildCategoryMetadata(data) {
  const { slug, name, page, totalPages, total, perPage, indexable, isExam } = data;
  const basePath = `/category/${slug}`;
  const path = page > 1 ? `${basePath}?page=${page}` : basePath;
  const pageSuffix = page > 1 ? ` – Page ${page}` : "";

  const custom = CATEGORY_META[slug];
  const title = custom
    ? fitTitle(`${custom.title}${pageSuffix}`, `${name} MCQs${pageSuffix}`)
    : isExam
    ? fitTitle(`${name} MCQs by Post Category${pageSuffix}`, `${name} MCQs${pageSuffix}`)
    : fitTitle(`${name} MCQs with Answers${pageSuffix}`, `${name} MCQs${pageSuffix}`, `${name}${pageSuffix}`);

  let description;
  if (custom && page === 1 && custom.description(total)) {
    description = custom.description(total);
  } else if (isExam) {
    description = `${name} MCQs grouped by post category, with links to the exam guide and past papers. Free practice questions on PakLearners.`;
  } else if (total > 0) {
    const pageNote = totalPages > 1 ? ` Page ${page} of ${totalPages}.` : "";
    description = `Practise ${total.toLocaleString("en-US")} ${name} MCQs with answers for FPSC, PPSC, KPPSC, ETEA and NTS tests, ${perPage} per page.${pageNote}`;
  } else {
    description = `${name} MCQs for competitive exams in Pakistan. Questions are being added — practise related subject MCQs on PakLearners meanwhile.`;
  }
  if (description.length > 160) description = `${description.slice(0, 157).replace(/\s+\S*$/, "")}…`;

  return buildPageMetadata({
    title,
    description,
    path,
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
  });
}
