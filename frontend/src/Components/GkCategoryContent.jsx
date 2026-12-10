import Link from "next/link";
import { FaChevronDown, FaCheck, FaFilePdf } from "react-icons/fa";
import { gkPage, gkIntro, gkSections, gkFaqs, gkDisclaimer } from "@/data/gkCategoryContent";

/**
 * Server-rendered static content for /category/general-knowledge.
 * <GkTop> sits between the hero and the MCQ list (kept short so MCQs stay near the top);
 * <GkBottom> follows the MCQ list. Both are passed into MCQS_cart as props.
 */

const linkClass = "font-bold text-[#1565C0] hover:underline";

function RichText({ text }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let match;
  let i = 0;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [, label, href, bold] = match;
    parts.push(
      bold ? (
        <strong key={i++} className="text-slate-900">
          {bold}
        </strong>
      ) : (
        <Link key={i++} href={href} className={linkClass}>
          {label}
        </Link>
      )
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

const formatDate = (value) => {
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? null
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Karachi" });
};

const toc = [
  { id: "mcq-practice-section", title: "MCQs" },
  ...gkSections.map((s) => ({ id: s.id, title: s.title })),
  { id: "gk-faq", title: "FAQs" },
];

export function GkTop({ total, newest, page, totalPages }) {
  const updated = newest ? formatDate(newest) : null;
  return (
    <section className="mt-6 md:mt-8 bg-white rounded-none md:rounded-2xl border border-x-0 md:border border-slate-100 shadow-sm px-5 py-5 md:px-8 md:py-6 space-y-3">
      <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed">
        {gkIntro.replace("{count}", total.toLocaleString("en-US"))}
        {totalPages > 1 ? ` This is page ${page} of ${totalPages}.` : ""}
      </p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
        {updated ? (
          <span>
            Last updated: <time dateTime={String(newest).slice(0, 10)}>{updated}</time>
          </span>
        ) : null}
        <a
          href={gkPage.pdfPath}
          download
          className="inline-flex items-center gap-1.5 bg-orange-500 text-white font-bold px-3 py-1.5 rounded-lg hover:bg-orange-600"
        >
          <FaFilePdf size={11} aria-hidden="true" /> Download GK MCQs (PDF)
        </a>
      </div>
      <nav aria-label="On this page" className="text-xs text-slate-600">
        <span className="font-bold text-slate-400 uppercase tracking-wider mr-2">On this page:</span>
        {toc.map((item, i) => (
          <span key={item.id}>
            {i > 0 ? <span className="text-slate-300 mx-1.5">·</span> : null}
            <a href={`#${item.id}`} className="font-semibold hover:text-[#1565C0] hover:underline">
              {item.title}
            </a>
          </span>
        ))}
      </nav>
    </section>
  );
}

function Block({ block }) {
  if (block.type === "ul") {
    return (
      <ul className="space-y-2">
        {block.items.map((item) => (
          <li key={item} className="flex gap-2 items-start">
            <FaCheck className="text-emerald-500 mt-1 shrink-0" size={12} aria-hidden="true" />
            <span>
              <RichText text={item} />
            </span>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p>
      <RichText text={block.text} />
    </p>
  );
}

export function GkBottom() {
  return (
    <div className="space-y-6 mt-6">
      {gkSections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="bg-white rounded-none md:rounded-2xl border border-x-0 md:border border-slate-100 p-6 md:p-8 shadow-sm scroll-mt-24"
        >
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-4">{section.title}</h2>
          <div className="space-y-4 text-sm md:text-[15px] text-slate-600 leading-relaxed">
            {section.blocks.map((block, i) => (
              <Block key={`${section.id}-${i}`} block={block} />
            ))}
          </div>
        </section>
      ))}

      <section
        id="gk-faq"
        className="bg-white rounded-none md:rounded-2xl border border-x-0 md:border border-slate-100 p-6 md:p-8 shadow-sm scroll-mt-24"
      >
        <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-4">General knowledge MCQs: FAQs</h2>
        <div className="space-y-2">
          {gkFaqs.map((faq, i) => (
            <details key={faq.q} open={i === 0} className="group border border-slate-100 rounded-xl overflow-hidden">
              <summary className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left bg-slate-50 hover:bg-slate-100/80 transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="text-sm font-bold text-slate-900">{faq.q}</h3>
                <FaChevronDown size={12} className="text-slate-400 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="px-4 py-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-white">
                <p>{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section
        id="gk-download"
        className="bg-blue-50 rounded-none md:rounded-2xl border border-x-0 md:border border-blue-100 p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h2 className="text-base font-black text-slate-900">Practise offline</h2>
          <p className="text-sm text-slate-600">
            Download 100 GK MCQs from this bank with an answer key, the study tips above and a printable 30-day GK planner.
          </p>
        </div>
        <a
          href={gkPage.pdfPath}
          download
          className="inline-flex items-center justify-center gap-2 bg-[#1565C0] text-white text-sm font-bold px-5 py-3 rounded-xl hover:bg-[#0d47a1] shrink-0"
        >
          <FaFilePdf size={13} aria-hidden="true" /> Download PDF
        </a>
      </section>

      <aside className="rounded-none md:rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900 leading-relaxed">
        <p>{gkDisclaimer}</p>
      </aside>
    </div>
  );
}
