import { notFound } from "next/navigation";

/**
 * Every government exam has its own static route (/government-exams/fpsc, /css, …),
 * so this catch-all only receives unknown slugs. Return a real 404 instead of the
 * old client-side "Redirecting…" placeholder (soft 404).
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return [];
}

export default function Page() {
  notFound();
}
