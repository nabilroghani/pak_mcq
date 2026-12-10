import { cache } from "react";
import { getCategoryMcqs } from "@/lib/mcqData";

/**
 * Live feed for /current-affairs/daily.
 * Reads the current-affairs parent categories (the API also returns their direct children,
 * e.g. current-federal-ministers, current-world-leaders), newest first.
 * Requests go through the shared Next.js data cache and revalidate hourly (see lib/mcqData.js).
 *
 * If no current-affairs MCQs exist, the page falls back to the newest General Knowledge MCQs,
 * clearly labelled as GK. Nothing is invented.
 */

export const CURRENT_AFFAIRS_SOURCES = [
  "pak-current-affairs",
  "world-current-affairs",
  "pak-world-affairs-1000-mcqs",
];
export const FALLBACK_SOURCE = "general-knowledge";
/** Cap for the GK fallback so the page does not duplicate the whole GK category. */
export const FALLBACK_MAX_ITEMS = 100;

function toItem(m) {
  return {
    id: String(m._id),
    question: String(m.question || "").replace(/\s+/g, " ").trim(),
    options: (Array.isArray(m.options) ? m.options : []).map((o) => String(o).replace(/\s+/g, " ").trim()),
    answer: String(m.correctAnswer || "").replace(/\s+/g, " ").trim(),
    explanation: String(m.explanation || "").replace(/\s+/g, " ").trim(),
    category: m.category || "",
    createdAt: m.createdAt || m.updatedAt || null,
  };
}

const newestFirst = (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0);

/**
 * @returns {Promise<{ mode: "current-affairs" | "fallback" | "unavailable", items: object[], newest: string | null }>}
 */
export const getDailyFeed = cache(async () => {
  const lists = await Promise.all(CURRENT_AFFAIRS_SOURCES.map((slug) => getCategoryMcqs(slug)));
  const reachable = lists.some((l) => Array.isArray(l));

  const seen = new Set();
  const caItems = lists
    .flatMap((l) => (Array.isArray(l) ? l : []))
    .filter((m) => (seen.has(String(m._id)) ? false : seen.add(String(m._id))))
    .map(toItem)
    .sort(newestFirst);

  if (caItems.length > 0) {
    return { mode: "current-affairs", items: caItems, newest: caItems[0].createdAt };
  }

  const gk = await getCategoryMcqs(FALLBACK_SOURCE);
  if (!reachable && !Array.isArray(gk)) return { mode: "unavailable", items: [], newest: null };

  const fallback = (Array.isArray(gk) ? gk : []).map(toItem).sort(newestFirst).slice(0, FALLBACK_MAX_ITEMS);
  return { mode: "fallback", items: fallback, newest: fallback[0]?.createdAt || null };
});

/** Parse ?page= safely. Returns null for invalid values (caller should 404). */
export function parsePage(value) {
  if (value === undefined || value === null || value === "") return 1;
  const raw = Array.isArray(value) ? value[0] : value;
  if (!/^\d+$/.test(String(raw))) return null;
  const n = Number(raw);
  return n >= 1 ? n : null;
}

export function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Karachi" });
}
