/**
 * Single source of truth for permanent URL redirects.
 * Used by next.config.mjs (redirects()) and by the sitemap (redirect sources are never listed).
 *
 * Note: next.config sources match case-insensitively. Uppercase → lowercase /category/ URLs
 * are handled case-sensitively in src/middleware.js instead.
 */

const examHubSlugs = ["fpsc", "ppsc", "kppsc", "bpsc", "spsc", "ajkpsc", "nts", "ots", "etea", "css", "pms"];

const kppscShortcuts = [
  ["syllabus", "/government-exams/kppsc/syllabus"],
  ["past-papers", "/past-papers/kppsc"],
  ["mcqs", "/government-exams/kppsc/mcqs"],
  ["jobs", "/government-exams/kppsc/jobs"],
  ["eligibility", "/government-exams/kppsc/eligibility"],
  ["preparation", "/government-exams/kppsc/preparation"],
  ["online-test", "/government-exams/kppsc/online-tests"],
  ["online-tests", "/government-exams/kppsc/online-tests"],
];

/** Duplicate / legacy category slugs (decision table in SEO_FIX_PLAN.md, Phase 2.6). */
const categoryMoves = [
  ["pak-study-1000-mcqs", "pak-study"],
  ["pakstudy-1000-mcqs", "pak-study"],
  ["islamic-study-1000-mcqs", "islamic-studies"],
  ["computer", "computer-science"],
  ["urdu", "urdu-mcqs"],
  ["pedagogy", "pedagogy-mcqs"],
  ["mathematics", "math"],
];

/** [source, destination] pairs, all permanent (308). */
export const permanentRedirects = [
  ...categoryMoves.map(([from, to]) => [`/category/${from}`, `/category/${to}`]),
  ["/job-updates", "/jobs"],
  ["/e-book", "/study-resources/books"],
  ["/quiz-General", "/online-tests/start"],
  ["/fpsc-past-papers", "/past-papers/fpsc"],
  ["/css-past-papers", "/government-exams/css"],
  // Subject "MCQ hubs" that never existed as pages — send to the real subject banks.
  ["/mcqs/pakistan-studies", "/category/pak-study"],
  ["/mcqs/pak-study", "/category/pak-study"],
  ["/mcqs/general-knowledge", "/category/general-knowledge"],
  ["/mcqs/current-affairs", "/current-affairs"],
  // Commission sub-pages that were linked but never built.
  ["/government-exams/fpsc/online-tests", "/online-tests/fpsc"],
  ["/government-exams/ppsc/online-tests", "/online-tests/ppsc"],
  ["/government-exams/fpsc/past-papers", "/past-papers/fpsc"],
  ["/government-exams/ppsc/past-papers", "/past-papers/ppsc"],
  ["/government-exams/fpsc/mcqs", "/mcqs/fpsc"],
  ["/government-exams/ppsc/mcqs", "/mcqs/ppsc"],
  ["/kppsc", "/government-exams/kppsc"],
  ["/government-exams/kppsc/online-test", "/government-exams/kppsc/online-tests"],
  ["/online-tests/kppsc", "/government-exams/kppsc/online-tests"],
  // Identical content to /past-papers/kppsc (audit: 100% duplicate) — keep the /past-papers/ pattern.
  ["/government-exams/kppsc/past-papers", "/past-papers/kppsc"],
  ...examHubSlugs.map((slug) => [`/${slug}`, `/government-exams/${slug}`]),
  ...kppscShortcuts.map(([segment, to]) => [`/kppsc/${segment}`, to]),
];

export const redirectSources = new Set(permanentRedirects.map(([from]) => from.toLowerCase()));

export function nextRedirects() {
  return [
    ...permanentRedirects.map(([source, destination]) => ({ source, destination, permanent: true })),
    { source: "/admin", destination: "/admin/dashboard", permanent: false },
  ];
}
