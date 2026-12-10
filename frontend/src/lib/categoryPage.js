import { examCategoryMap } from "@/data/siteStructure";
import {
  MCQS_PER_PAGE,
  getAllCategories,
  getCategoryMcqs,
  findCategory,
  childCategories,
  siblingCategories,
  parentCategory,
  buildSubjectTree,
  getSubjectBanks,
  slimMcq,
} from "@/lib/mcqData";

/** Display names that read better than the raw DB names. */
const DISPLAY_NAMES = {
  "pak-current-affairs": "Pakistan Current Affairs",
  "world-current-affairs": "World Current Affairs",
  "general-knowledge": "General Knowledge",
  "islamic-studies": "Islamic Studies",
  "pak-study": "Pakistan Studies",
  "computer-science": "Computer Science",
  "urdu-mcqs": "Urdu",
  "pedagogy-mcqs": "Pedagogy",
  "issb-preparation": "ISSB Preparation",
  math: "Mathematics",
  "important-category": "Important Subjects",
  "most-important-and-repeated-mcqs": "Most Important and Repeated",
  "special-exams-preparation": "Special Exams Preparation",
  "kppsc-exams": "KPPSC Exams",
};

/**
 * "(1000) MCQs" collections that are still empty, paired with the populated subject they
 * overlap with. Each empty page links to its companion; the companion links back only once
 * the collection has questions (see SEO_FIX_PLAN.md, Phase 2.6).
 */
export const CATEGORY_COMPANIONS = {
  "general-knowledge-1000-mcqs": "general-knowledge",
  "everyday-science-important-1000-mcqs": "everyday-science",
  "computer-science-1000-mcqs": "computer-science",
  "pak-world-affairs-1000-mcqs": "pak-current-affairs",
};

export function categoryDisplayName(slug, dbName) {
  const lower = slug?.toLowerCase();
  if (DISPLAY_NAMES[lower]) return DISPLAY_NAMES[lower];
  const exam = examCategoryMap[lower];
  if (exam) return `${exam.label} Exams`;
  const base = (dbName || slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())).trim();
  return base.replace(/\s+mcqs?$/i, "").replace(/\s{2,}/g, " ").trim();
}

function buildIntro({ name, count, page, totalPages, perPage, childCount, parentName, explained }) {
  const subject = `${name} MCQs`;
  if (count > 0) {
    const where = parentName ? ` from the ${parentName} section` : "";
    const answers = explained > 0
      ? "the correct option highlighted and a short explanation where one is available"
      : "the correct option highlighted";
    const pageNote = totalPages > 1 ? ` This is page ${page} of ${totalPages}.` : "";
    const narrow = childCount > 0
      ? ` Pick one of the ${childCount} subtopics below to narrow your practice, or switch to quiz mode to test yourself first.`
      : " Read through them in reading mode, then switch to quiz mode and answer without looking at the key.";
    return `PakLearners has ${count.toLocaleString("en-US")} ${subject}${where}, shown ${perPage} per page with ${answers}.${pageNote}${narrow} These questions suit the general-knowledge style papers set by FPSC, PPSC, KPPSC, ETEA, NTS and other recruitment bodies.`;
  }
  if (childCount > 0) {
    return `${name} on PakLearners is organised into ${childCount} subtopics, listed below. Questions for this section are still being added, so start with a subtopic or one of the subject banks linked further down the page.`;
  }
  const related = parentName ? `the ${parentName} section` : "the subject banks linked below";
  return `${subject} are being added to PakLearners. Until this set is published, practise related questions in ${related} so your preparation does not stall.`;
}

/**
 * Everything the /category/[slug] page needs, fetched on the server.
 * Returns null when the slug is unknown (→ 404).
 */
export async function getCategoryPageData(rawSlug, rawPage = 1) {
  const slug = String(rawSlug || "").toLowerCase();
  const page = Number(rawPage) || 1;
  const categories = await getAllCategories();
  const apiDown = categories === null;
  const category = findCategory(categories, slug);
  const examContext = examCategoryMap[slug] || null;

  if (!category && !examContext && !apiDown) return null;

  const mcqs = (await getCategoryMcqs(slug)) || [];
  const total = mcqs.length;
  const totalPages = Math.max(1, Math.ceil(total / MCQS_PER_PAGE));
  if (page < 1 || page > totalPages || !Number.isInteger(page)) return { outOfRange: true };

  const parent = parentCategory(categories, category);
  const children = childCategories(categories, category);
  const siblings = siblingCategories(categories, category);
  const name = categoryDisplayName(slug, category?.name);
  const parentName = parent && parent.parent ? categoryDisplayName(parent.slug, parent.name) : null;
  const pageItems = mcqs.slice((page - 1) * MCQS_PER_PAGE, page * MCQS_PER_PAGE).map(slimMcq);
  const explained = pageItems.filter((m) => m.explanation).length;

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "MCQs", path: "/mcqs" },
    ...(parent?.parent ? [{ name: categoryDisplayName(parent.slug, parent.name), path: `/category/${parent.slug}` }] : []),
    { name: `${name} MCQs`, path: `/category/${slug}` },
  ];

  const banks = (await getSubjectBanks()).filter((b) => b.slug !== slug && b.count > 0);
  const companionSlug = CATEGORY_COMPANIONS[slug];
  const reverseCompanions = [];
  for (const [collection, subject] of Object.entries(CATEGORY_COMPANIONS)) {
    if (subject !== slug) continue;
    const items = await getCategoryMcqs(collection);
    if (items?.length) reverseCompanions.push({ name: `${categoryDisplayName(collection)} MCQs`, path: `/category/${collection}`, note: `${items.length.toLocaleString("en-US")} questions` });
  }
  const companion = companionSlug
    ? [{ name: `${categoryDisplayName(companionSlug)} MCQs`, path: `/category/${companionSlug}`, note: "Full subject bank" }]
    : [];

  const related = [
    ...companion,
    ...reverseCompanions,
    ...(parent && parent.parent ? [{ name: `${categoryDisplayName(parent.slug, parent.name)} MCQs`, path: `/category/${parent.slug}` }] : []),
    ...siblings.slice(0, 8).map((s) => ({ name: `${categoryDisplayName(s.slug, s.name)} MCQs`, path: `/category/${s.slug}` })),
    ...banks.map((b) => ({ name: b.name, path: b.path, note: `${b.count.toLocaleString("en-US")} questions` })),
    { name: "Exam-wise MCQs", path: "/mcqs" },
    { name: "Past Papers", path: "/past-papers" },
    { name: "Online Tests", path: "/online-tests" },
  ];

  return {
    slug,
    name,
    page,
    total,
    totalPages,
    perPage: MCQS_PER_PAGE,
    mcqs: pageItems,
    subCats: children,
    subjectTree: buildSubjectTree(categories),
    breadcrumbs,
    related,
    isExam: Boolean(examContext),
    // Top-level groupings (e.g. "Important Category") only aggregate their subjects' questions,
    // so they would duplicate the subject pages — keep them crawlable but out of the index.
    indexable: Boolean(examContext) || (total > 0 && !(category && !category.parent && children.length > 0)),
    intro: examContext
      ? examContext.intro
      : buildIntro({
          name,
          count: total,
          page,
          totalPages,
          perPage: MCQS_PER_PAGE,
          childCount: children.length,
          parentName: parentName || (companionSlug ? categoryDisplayName(companionSlug) : null),
          explained,
        }),
    apiDown,
  };
}
