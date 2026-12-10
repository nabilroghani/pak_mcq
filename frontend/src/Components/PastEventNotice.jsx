/**
 * Visible notice for pages/posts whose exam dates have already passed.
 * Wording is fixed on purpose: no new dates or results are stated here.
 */
export default function PastEventNotice({ officialName, officialUrl, className = "" }) {
  return (
    <aside
      role="note"
      className={`rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm md:text-[15px] leading-relaxed text-amber-900 ${className}`}
    >
      <strong className="font-black">This exam date has passed.</strong> Check the official website for results and the
      next schedule:{" "}
      <a
        href={officialUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="font-bold underline decoration-amber-500 underline-offset-2 hover:text-amber-700"
      >
        {officialName} official website
      </a>
      .
    </aside>
  );
}
