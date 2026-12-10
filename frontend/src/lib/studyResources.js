/**
 * Catalogue of REAL study material for /study-resources and its sub-pages.
 *
 * Every item here exists: a database record (books, MCQ subject banks), a page on this
 * site, a blog post, or a PDF file in /public/downloads. Nothing is invented.
 * Dates come from the item's own data (DB createdAt, blog dateModified, guide meta
 * dateModified) or, where a page has no date field, from its last git commit.
 */
import { cache } from "react";
import { getBooks, getSubjectBanks, getCategoryMcqs } from "@/lib/mcqData";
import { blogPostList } from "@/data/blogPosts";
import { cssGuideMeta } from "@/data/cssGuide";
import { fpscMcqsMeta } from "@/data/fpscMcqsPage";
import { dailyCaMeta } from "@/data/dailyCurrentAffairsPage";
import { pmsGuideMeta } from "@/data/pmsGuide";
import { otsGuideMeta } from "@/data/otsGuide";
import { matricGuideMeta } from "@/data/matricJobsGuide";
import { kppscEligibilityMeta } from "@/data/kppscEligibilityGuide";
import { kppscPreparationMeta } from "@/data/kppscPreparationGuide";
import { studyResourcePages } from "@/data/studyResources";

/** Guide pages on this site. `topics` decides which sub-pages list them. */
const SITE_GUIDES = [
  { meta: cssGuideMeta, tag: "CSS", topics: ["guides", "interview"], pdfTitle: "CSS exam in Pakistan guide (PDF)" },
  { meta: pmsGuideMeta, tag: "PMS", topics: ["guides", "interview"], pdfTitle: "PMS exam in Pakistan guide (PDF)" },
  { meta: kppscPreparationMeta, tag: "KPPSC", topics: ["guides", "tips"], pdfTitle: "KPPSC 8-week study plan (PDF)" },
  { meta: kppscEligibilityMeta, tag: "KPPSC", topics: ["guides"], pdfTitle: "KPPSC eligibility checklist (PDF)" },
  { meta: matricGuideMeta, tag: "Matric jobs", topics: ["guides"], pdfTitle: "Matric level government jobs guide (PDF)" },
  { meta: otsGuideMeta, tag: "OTS", topics: ["guides", "tips"], pdfTitle: "OTS test guide (PDF)" },
  { meta: fpscMcqsMeta, tag: "FPSC", topics: ["tips"], pdfTitle: "FPSC MCQs practice guide (PDF)" },
  // dailyCaMeta has no dateModified field; date = last commit of its data file.
  { meta: { ...dailyCaMeta, dateModified: "2026-12-10" }, tag: "Current affairs", topics: ["tips"], pdfTitle: "Daily current affairs study plan (PDF)" },
];

/** Syllabus pages on this site (dates = last commit of the page). */
const SYLLABUS_PAGES = [
  {
    title: "KPPSC syllabus by post type",
    description: "How the KPPSC syllabus changes by post, where to download the official one and how to plan around it.",
    tag: "KPPSC",
    date: "2026-12-10",
    href: "/government-exams/kppsc/syllabus",
  },
  {
    title: "SPSC CCE syllabus and exam guide",
    description: "Sindh Public Service Commission's Combined Competitive Examination: paper structure and preparation guide.",
    tag: "SPSC",
    date: "2026-12-10",
    href: "/government-exams/spsc/cce",
  },
];

/** Blog posts tagged for each sub-page. */
const BLOG_TOPICS = {
  "how-to-prepare-for-kppsc-exams-2026": ["guides"],
  "fpsc-written-test-october-2026-preparation-guide": ["guides", "tips"],
  "css-mpt-2027-date-format-preparation-guide": ["guides"],
  "kppsc-past-papers-mcqs-preparation": ["guides", "tips"],
  "kppsc-pms-officer-written-exam-2026-schedule-preparation": ["guides"],
  "fpsc-october-2026-test-subject-wise-preparation-hub": ["guides"],
  "fpsc-vs-ppsc-vs-kppsc-public-service-commissions-pakistan": ["guides"],
};

/**
 * Database books that are clearly not study material are not listed.
 * As of 10 Dec 2026 the only book record is a personal CV (category "CV");
 * see MANUAL_TODO.md (/study-resources/books).
 */
const isStudyBook = (b) => b && b.title && !/^\s*cv\s*$/i.test(b.category || "");

const guideItems = (topic) =>
  SITE_GUIDES.filter((g) => !topic || g.topics.includes(topic)).map(({ meta, tag }) => ({
    id: `guide:${meta.path}`,
    kind: "guide",
    title: meta.h1,
    description: meta.description,
    tag,
    date: meta.dateModified,
    href: meta.path,
  }));

const guidePdfItems = (topic) =>
  SITE_GUIDES.filter((g) => g.meta.pdfPath && (!topic || g.topics.includes(topic))).map(({ meta, tag, pdfTitle }) => ({
    id: `pdf:${meta.pdfPath}`,
    kind: "pdf",
    title: pdfTitle,
    description: `Free PDF version of the page, for offline study. Read it online: ${meta.title}.`,
    tag,
    date: meta.dateModified,
    href: meta.pdfPath,
    download: true,
  }));

/** The PDFs published with each study-resources page (only pages present in the registry). */
const studyPagePdfItems = () =>
  Object.values(studyResourcePages)
    .filter((p) => p.pdf)
    .map((p) => ({
      id: `pdf:${p.pdf.path}`,
      kind: "pdf",
      title: p.pdf.title,
      description: p.pdf.description,
      tag: "Study skills",
      date: p.meta.dateModified,
      href: p.pdf.path,
      download: true,
    }));

const blogItems = (topic) =>
  blogPostList
    .filter((p) => (topic ? (BLOG_TOPICS[p.slug] || []).includes(topic) : true))
    .map((p) => ({
      id: `blog:${p.slug}`,
      kind: "blog",
      title: p.title,
      description: p.excerpt,
      tag: p.category,
      date: p.dateModified || p.datePublished,
      href: `/blog/${p.slug}`,
    }));

const syllabusItems = () => SYLLABUS_PAGES.map((p) => ({ id: `syllabus:${p.href}`, kind: "guide", ...p }));

const getBookItems = cache(async () => {
  const books = await getBooks();
  if (!Array.isArray(books)) return { items: [], total: 0, available: false };
  const items = books.filter(isStudyBook).map((b) => ({
    id: `book:${b._id}`,
    kind: "book",
    title: b.title,
    description: [b.author && `By ${b.author}`, b.size].filter(Boolean).join(" · "),
    tag: b.category,
    date: b.updatedAt || b.createdAt,
    href: `https://drive.google.com/file/d/${encodeURIComponent(b.driveId)}/view`,
    external: true,
  }));
  return { items, total: books.length, available: true };
});

/** Subject MCQ banks from the database that actually have questions. */
const getBankItems = cache(async () => {
  const banks = await getSubjectBanks();
  const withDates = await Promise.all(
    banks
      .filter((b) => b.count > 0)
      .map(async (b) => {
        const mcqs = await getCategoryMcqs(b.slug);
        return {
          id: `bank:${b.slug}`,
          kind: "bank",
          title: b.name,
          description: `${b.count.toLocaleString("en-US")} MCQs with answers. Revise your notes on this subject, then practise here.`,
          tag: "MCQ bank",
          date: Array.isArray(mcqs) && mcqs[0]?.createdAt ? mcqs[0].createdAt : undefined,
          href: b.path,
        };
      })
  );
  return { items: withDates, empty: banks.filter((b) => !(b.count > 0)) };
});

const byDateDesc = (a, b) => String(b.date || "").localeCompare(String(a.date || ""));
const dedupe = (items) => [...new Map(items.map((i) => [i.id, i])).values()];

/** Real items for each page. `realDbItems` = study records found in the database for that page. */
export const getStudyItems = cache(async (slug) => {
  const books = await getBookItems();
  const pagePdf = studyPagePdfItems().filter((p) => p.href === studyResourcePages[slug]?.pdf?.path);
  let items = [];
  let realDbItems = 0;
  let extra = {};

  switch (slug) {
    case "hub":
      items = [...guideItems(), ...syllabusItems(), ...blogItems(), ...guidePdfItems(), ...studyPagePdfItems(), ...books.items];
      realDbItems = books.items.length;
      break;
    case "study-notes": {
      const banks = await getBankItems();
      items = [...banks.items, ...pagePdf];
      extra = { emptyBanks: banks.empty };
      break;
    }
    case "preparation-guides":
      items = [...guideItems("guides"), ...blogItems("guides"), ...guidePdfItems("guides"), ...pagePdf];
      break;
    case "interview-preparation":
      items = [...guideItems("interview"), ...pagePdf];
      break;
    case "books":
      items = [...books.items, ...guidePdfItems(), ...studyPagePdfItems()];
      realDbItems = books.items.length;
      extra = { dbBookRecords: books.total, booksAvailable: books.available };
      break;
    case "syllabus":
      items = [...syllabusItems(), ...pagePdf];
      break;
    case "exam-tips":
      items = [...guideItems("tips"), ...blogItems("tips"), ...pagePdf];
      break;
    default:
      items = [];
  }

  items = dedupe(items).sort(byDateDesc);
  return { items, realDbItems, newest: items.find((i) => i.date)?.date || null, ...extra };
});

export const STUDY_PAGE_SIZE = 12;

/** "?page=N" → integer ≥ 1, or null when invalid. */
export function parseStudyPage(value) {
  if (value === undefined) return 1;
  const raw = Array.isArray(value) ? value[0] : value;
  if (!/^\d+$/.test(String(raw))) return null;
  const n = Number(raw);
  return n >= 1 ? n : null;
}

export function formatStudyDate(value) {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Karachi" });
}
