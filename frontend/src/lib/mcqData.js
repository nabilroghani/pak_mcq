import { cache } from "react";
import { redirectSources } from "@/data/redirects.mjs";

/**
 * Server-side data access for MCQ categories.
 * Every request goes through the Next.js data cache (ISR) and is revalidated hourly,
 * so category pages ship real questions in their HTML without a client fetch.
 */

export const MCQ_REVALIDATE_SECONDS = 3600;
export const MCQS_PER_PAGE = 20;

function apiBase() {
  return (process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api").replace(/\/$/, "");
}

async function fetchJson(path) {
  const response = await fetch(`${apiBase()}${path}`, {
    next: { revalidate: MCQ_REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Request failed (${response.status}) for ${path}`);
  return response.json();
}

const idOf = (value) => {
  if (!value) return null;
  if (typeof value === "object" && value._id) return String(value._id);
  return String(value);
};

/** All categories from the API, or null when the API is unreachable. */
export const getAllCategories = cache(async () => {
  try {
    const data = await fetchJson("/categories/all");
    // Categories whose URL permanently redirects (duplicates) are hidden from navigation.
    return Array.isArray(data) ? data.filter((c) => !redirectSources.has(`/category/${String(c.slug || "").toLowerCase()}`)) : null;
  } catch {
    return null;
  }
});

/** Approved MCQs for one category slug (the API also includes direct child categories). */
export const getCategoryMcqs = cache(async (slug) => {
  if (!slug) return null;
  try {
    const data = await fetchJson(`/mcqs/all?category=${encodeURIComponent(slug.toLowerCase())}`);
    return Array.isArray(data?.data) ? data.data : [];
  } catch {
    return null;
  }
});

async function getList(path, key = "data") {
  try {
    const data = await fetchJson(path);
    return Array.isArray(data?.[key]) ? data[key] : [];
  } catch {
    return null;
  }
}

/** Published job adverts, newest first (null when the API is unreachable). */
export const getJobs = cache(async () => {
  const jobs = await getList("/jobs/all");
  return jobs && [...jobs].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
});

/** Books / PDFs from the library collection (null when the API is unreachable). */
export const getBooks = cache(() => getList("/books/all"));

/** The current "Quiz of the Day", or null when none is published or the API is down. */
export const getLatestQuiz = cache(async () => {
  try {
    const data = await fetchJson("/quizzes/latest");
    return data?.quiz?.mcqs?.length ? data.quiz : null;
  } catch {
    return null;
  }
});

export function slimMcq(item) {
  return {
    _id: String(item._id),
    question: item.question || "",
    options: Array.isArray(item.options) ? item.options.map((option) => String(option)) : [],
    correctAnswer: item.correctAnswer || "",
    explanation: item.explanation || "",
    category: item.category || "",
  };
}

export function findCategory(categories, slug) {
  if (!Array.isArray(categories) || !slug) return null;
  const lower = slug.toLowerCase();
  return categories.find((c) => c.slug?.toLowerCase() === lower) || null;
}

export function childCategories(categories, category) {
  if (!Array.isArray(categories) || !category) return [];
  return categories
    .filter((c) => idOf(c.parent) === String(category._id))
    .map((c) => ({ _id: String(c._id), name: (c.name || "").trim(), slug: c.slug, createdAt: c.createdAt || null }));
}

export function siblingCategories(categories, category) {
  if (!Array.isArray(categories) || !category?.parent) return [];
  return categories
    .filter((c) => idOf(c.parent) === idOf(category.parent) && String(c._id) !== String(category._id))
    .map((c) => ({ _id: String(c._id), name: (c.name || "").trim(), slug: c.slug, createdAt: c.createdAt || null }));
}

export function parentCategory(categories, category) {
  if (!Array.isArray(categories) || !category?.parent) return null;
  return categories.find((c) => String(c._id) === idOf(category.parent)) || null;
}

/** Subject tree for the sidebar: top-level categories with their children. */
export function buildSubjectTree(categories) {
  if (!Array.isArray(categories) || categories.length === 0) return [];
  const sorted = [...categories].sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0));
  return sorted
    .filter((c) => !c.parent)
    .map((parent) => ({
      id: String(parent._id),
      name: (parent.name || "").trim(),
      slug: parent.slug,
      subCategories: sorted
        .filter((child) => idOf(child.parent) === String(parent._id))
        .map((child) => ({ id: String(child._id), name: (child.name || "").trim(), slug: child.slug })),
    }));
}

/** Question counts for a list of subject slugs (uses the same cached requests as the category pages). */
export async function getSubjectCounts(slugs) {
  const results = await Promise.all(slugs.map((slug) => getCategoryMcqs(slug)));
  return Object.fromEntries(slugs.map((slug, i) => [slug, Array.isArray(results[i]) ? results[i].length : null]));
}

/** Main subject banks shown on hubs, with live question counts. */
export const SUBJECT_BANKS = [
  { slug: "general-knowledge", name: "General Knowledge MCQs" },
  { slug: "pak-study", name: "Pakistan Studies MCQs" },
  { slug: "islamic-studies", name: "Islamic Studies MCQs" },
  { slug: "everyday-science", name: "Everyday Science MCQs" },
  { slug: "pak-current-affairs", name: "Pakistan Current Affairs MCQs" },
  { slug: "world-current-affairs", name: "World Current Affairs MCQs" },
  { slug: "english", name: "English MCQs" },
  { slug: "computer-science", name: "Computer Science MCQs" },
  { slug: "math", name: "Mathematics MCQs" },
  { slug: "urdu-mcqs", name: "Urdu MCQs" },
];

export const getSubjectBanks = cache(async () => {
  const counts = await getSubjectCounts(SUBJECT_BANKS.map((s) => s.slug));
  return SUBJECT_BANKS.map((s) => ({ ...s, path: `/category/${s.slug}`, count: counts[s.slug] }));
});
