import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import {
  siteSections,
  governmentExamPillars,
  mcqExamPillars,
  pastPaperPillars,
  onlineTestPillars,
  currentAffairsPillars,
  studyResourcePillars,
} from "@/data/siteStructure";
import { kppscSubPageList } from "@/data/kppscSubPages";
import {
  INDEXABLE_KPPSC_POST_TESTS,
  INDEXABLE_KPPSC_SUBJECT_TESTS,
} from "@/data/kppscOnlineTestsData";
import { redirectSources } from "@/data/redirects.mjs";

/**
 * Public, indexable static routes for sitemap.xml, each with the source file(s) that render it
 * (used for a real lastModified from git history).
 * Category, blog and job URLs are added in app/sitemap.js from live data.
 */

/** Routes that render but are noindex — never listed. */
export const NOINDEX_PATHS = new Set([
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
  "/submit",
  "/category/search",
]);

const APP_DIR = path.join(process.cwd(), "src", "app", "(site)");
const DATA_FILES = {
  structure: "src/data/siteStructure.js",
  hubContent: "src/data/hubContent.js",
  kppscSub: "src/data/kppscSubPages.js",
  kppscTests: "src/data/kppscOnlineTestsData.js",
};

function walkSitePages(dir, baseRoute = "") {
  const routes = [];
  if (!fs.existsSync(dir)) return routes;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "api") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name.startsWith("[")) continue; // dynamic segments are expanded from data below
      routes.push(...walkSitePages(full, `${baseRoute}/${entry.name}`));
    } else if (/^page\.(jsx?|tsx?)$/.test(entry.name)) {
      routes.push({ path: baseRoute || "/", files: [path.relative(process.cwd(), full).replace(/\\/g, "/")] });
    }
  }
  return routes;
}

const gitDates = new Map();
/** Last commit date (ISO) touching any of the files, or null when git is unavailable. */
export function lastCommitDate(files) {
  const key = files.join("|");
  if (gitDates.has(key)) return gitDates.get(key);
  let date = null;
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], {
      cwd: process.cwd(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    date = out || null;
  } catch {
    date = null;
  }
  gitDates.set(key, date);
  return date;
}

function routeFile(...segments) {
  return `src/app/(site)/${segments.join("/")}/page.jsx`;
}

export function getPublicSitemapPaths() {
  const entries = [...walkSitePages(APP_DIR)];
  const add = (p, files) => entries.push({ path: p, files });

  Object.values(siteSections).forEach((section) => add(`/${section.slug}`, [DATA_FILES.structure]));
  Object.values(governmentExamPillars).forEach((p) => add(`/government-exams/${p.slug}`, [DATA_FILES.structure]));
  kppscSubPageList.forEach((p) => add(`/government-exams/kppsc/${p.slug}`, [routeFile("government-exams/kppsc/[topic]"), DATA_FILES.kppscSub]));
  Object.values(mcqExamPillars).forEach((p) => add(`/mcqs/${p.slug}`, [routeFile("mcqs/[examSlug]"), DATA_FILES.structure, DATA_FILES.hubContent]));
  Object.values(pastPaperPillars).forEach((p) => add(`/past-papers/${p.slug}`, [routeFile("past-papers/[examSlug]"), DATA_FILES.structure, DATA_FILES.hubContent]));
  Object.values(onlineTestPillars).forEach((p) => add(`/online-tests/${p.slug}`, [routeFile("online-tests/[examSlug]"), DATA_FILES.structure, DATA_FILES.hubContent]));
  Object.values(currentAffairsPillars).forEach((p) => add(`/current-affairs/${p.slug}`, [routeFile("current-affairs/[topicSlug]"), DATA_FILES.structure, DATA_FILES.hubContent]));
  Object.values(studyResourcePillars).forEach((p) => add(`/study-resources/${p.slug}`, [routeFile("study-resources/[topicSlug]"), DATA_FILES.structure, DATA_FILES.hubContent]));
  INDEXABLE_KPPSC_POST_TESTS.filter((s) => s !== "pms").forEach((s) =>
    add(`/government-exams/kppsc/online-tests/${s}`, [routeFile("government-exams/kppsc/online-tests/[postSlug]"), DATA_FILES.kppscTests])
  );
  INDEXABLE_KPPSC_SUBJECT_TESTS.forEach((s) =>
    add(`/government-exams/kppsc/online-tests/subject/${s}`, [routeFile("government-exams/kppsc/online-tests/subject/[subjectSlug]"), DATA_FILES.kppscTests])
  );

  const byPath = new Map();
  for (const { path: raw, files } of entries) {
    const p = raw === "/" ? "/" : raw.replace(/\/+/g, "/").replace(/\/$/, "");
    if (NOINDEX_PATHS.has(p) || p.startsWith("/admin") || p.startsWith("/reset-password") || p.includes("[")) continue;
    if (redirectSources.has(p.toLowerCase())) continue;
    const prev = byPath.get(p);
    byPath.set(p, prev ? [...new Set([...prev, ...files])] : files);
  }

  return [...byPath.entries()]
    .map(([p, files]) => ({ path: p, lastModified: lastCommitDate(files) }))
    .sort((a, b) => a.path.localeCompare(b.path));
}
