import { mainSubjectFallback } from "@/data/kppscExamCategories";

const REVALIDATE_SECONDS = 3600;

function apiBase() {
  return (process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api").replace(/\/$/, "");
}

async function fetchJson(path) {
  const response = await fetch(`${apiBase()}${path}`, {
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${path}`);
  }
  return response.json();
}

function idOf(value) {
  if (!value) return null;
  if (typeof value === "object" && value._id) return String(value._id);
  return String(value);
}

export function fallbackSubjectTree() {
  return mainSubjectFallback.map((subject) => ({
    id: subject.slug,
    name: subject.name,
    slug: subject.slug,
    subCategories: [],
  }));
}

export function fallbackCategoryCards() {
  return mainSubjectFallback.map((subject, index) => ({
    _id: subject.slug,
    name: subject.name,
    slug: subject.slug,
    createdAt: new Date(Date.UTC(2024, 0, index + 1)).toISOString(),
  }));
}

export function buildSubjectTree(categories) {
  if (!Array.isArray(categories) || categories.length === 0) {
    return fallbackSubjectTree();
  }

  const sorted = [...categories].sort(
    (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0)
  );
  const parents = sorted.filter((category) => !category.parent);
  if (parents.length === 0) return fallbackSubjectTree();

  return parents.map((parent) => ({
    id: String(parent._id),
    name: parent.name,
    slug: parent.slug,
    subCategories: sorted
      .filter((child) => idOf(child.parent) === String(parent._id))
      .map((child) => ({
        id: String(child._id),
        name: child.name,
        slug: child.slug,
      })),
  }));
}

export function subcategoriesFor(categories, slug) {
  if (!Array.isArray(categories) || !slug) return [];
  const current = categories.find((category) => category.slug?.toLowerCase() === slug.toLowerCase());
  if (!current) return [];

  let children = categories.filter((category) => idOf(category.parent) === String(current._id));
  if (children.length === 0 && current.parent) {
    children = categories.filter((category) => idOf(category.parent) === idOf(current.parent));
  }

  return children.map((item) => ({
    _id: String(item._id),
    name: item.name,
    slug: item.slug,
    createdAt: item.createdAt || null,
  }));
}

function slimMcq(item) {
  return {
    _id: String(item._id),
    question: item.question || "",
    options: Array.isArray(item.options) ? item.options.map((option) => String(option)) : [],
    correctAnswer: item.correctAnswer || "",
    explanation: item.explanation || "",
    category: item.category || "",
  };
}

export async function getHomepageData() {
  const [categories, jobs, mcqs] = await Promise.all([
    fetchJson("/categories/all").catch(() => []),
    fetchJson("/jobs/all").catch(() => null),
    fetchJson("/mcqs/all?category=pak-current-affairs").catch(() => null),
  ]);

  const categoryList = Array.isArray(categories) ? categories : [];
  const children = subcategoriesFor(categoryList, "pak-current-affairs");
  const usingFallbackCards = children.length === 0;
  const jobList = Array.isArray(jobs?.data) ? jobs.data : [];

  return {
    subCategories: usingFallbackCards ? fallbackCategoryCards() : children,
    categoriesLabel: usingFallbackCards ? "Browse categories" : "",
    subjectTree: buildSubjectTree(categoryList),
    jobs: jobList.slice(0, 5).map((job) => ({
      id: String(job._id),
      title: job.jobTitle || "Job update",
      organization: job.organization || "",
      location: job.location || "",
      createdAt: job.createdAt || null,
      deadline: job.deadline || null,
    })),
    initialMcqs: Array.isArray(mcqs?.data) ? mcqs.data.slice(0, 10).map(slimMcq) : [],
  };
}
