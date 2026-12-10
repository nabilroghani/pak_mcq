import { buildPageMetadata } from "@/seo/buildPageMetadata";

/** Max length of the page-specific part of the title; the layout appends " | PakLearners" (14 chars). */
const TITLE_BASE_MAX = 46;

function fitTitle(...candidates) {
  return candidates.find((t) => t.length <= TITLE_BASE_MAX) || candidates[candidates.length - 1].slice(0, TITLE_BASE_MAX).trim();
}

/**
 * Metadata for /category/[slug] built from server data (see lib/categoryPage.js).
 * Paginated pages are self-canonical; empty categories are noindex,follow.
 */
export function buildCategoryMetadata(data) {
  const { slug, name, page, totalPages, total, perPage, indexable, isExam } = data;
  const basePath = `/category/${slug}`;
  const path = page > 1 ? `${basePath}?page=${page}` : basePath;
  const pageSuffix = page > 1 ? ` – Page ${page}` : "";

  const title = isExam
    ? fitTitle(`${name} MCQs by Post Category${pageSuffix}`, `${name} MCQs${pageSuffix}`)
    : fitTitle(`${name} MCQs with Answers${pageSuffix}`, `${name} MCQs${pageSuffix}`, `${name}${pageSuffix}`);

  let description;
  if (isExam) {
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
