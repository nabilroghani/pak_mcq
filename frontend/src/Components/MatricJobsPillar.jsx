import Link from "next/link";
import { FaChevronDown, FaCheck, FaArrowRight, FaArrowLeft, FaFilePdf } from "react-icons/fa";
import Breadcrumbs from "@/Components/Breadcrumbs";
import {
  matricGuideMeta as meta,
  matricGuideIntro as intro,
  matricGuideSections as sections,
  matricGuideFaqs as faqs,
  matricGuideDisclaimer as disclaimer,
} from "@/data/matricJobsGuide";

/**
 * Server component — all content (incl. every FAQ answer) is in the raw HTML.
 * Content lives in @/data/matricJobsGuide.js.
 */

const linkClass = "font-bold text-[#1565C0] hover:underline";

/** Render "[text](href)" links and "**bold**" inside a plain string. */
function RichText({ text }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let match;
  let i = 0;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [, label, href, bold] = match;
    if (bold) {
      parts.push(
        <strong key={i++} className="text-slate-800">
          {bold}
        </strong>
      );
      last = re.lastIndex;
      continue;
    }
    parts.push(
      href.startsWith("http") ? (
        <a key={i++} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {label}
        </a>
      ) : (
        <Link key={i++} href={href} className={linkClass}>
          {label}
        </Link>
      )
    );
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function Block({ block }) {
  if (block.type === "h3") {
    return <h3 className="text-base md:text-lg font-black text-slate-900 pt-2">{block.text}</h3>;
  }
  if (block.type === "ul") {
    return (
      <ul className="space-y-2.5">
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

const quickLinks = [
  { name: "Latest government job ads", path: "/jobs" },
  { name: "PPSC exam guide", path: "/government-exams/ppsc" },
  { name: "KPPSC exam guide", path: "/government-exams/kppsc" },
  { name: "NTS test guide", path: "/government-exams/nts" },
  { name: "Past papers", path: "/past-papers" },
  { name: "Free online tests", path: "/online-tests" },
  { name: "General knowledge MCQs", path: "/category/general-knowledge" },
  { name: "BPS pay scales explained", path: "/blog/bps-pay-scale-2026-pakistan-explained" },
];

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Government Exams", path: "/government-exams" },
  { name: "Matric Level Jobs" },
];

const toc = [
  ...sections.map((s) => ({ id: s.id, title: s.title })),
  { id: "faq", title: "Matric level jobs FAQs" },
  { id: "disclaimer", title: "Disclaimer" },
];

export default function MatricJobsPillar() {
  return (
    <div className="bg-slate-50 text-slate-800">
      <div className="bg-gradient-to-br from-[#0d47a1] via-[#1565C0] to-slate-900 px-4 md:px-6 py-12 md:py-16 text-white relative overflow-hidden rounded-b-[2rem]">
        <div className="relative z-10 max-w-5xl mx-auto">
          <Breadcrumbs items={breadcrumbs} variant="light" />
          <Link
            href="/government-exams"
            className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-sky-300 hover:text-white transition-colors mb-4"
          >
            <FaArrowLeft size={10} aria-hidden="true" /> All Government Exams
          </Link>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-300 mb-2">
            BPS-1 to BPS-6 style posts · 10th class
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-3 leading-tight max-w-4xl">
            {meta.h1}
          </h1>
          <p className="text-xs text-blue-100/80 mb-4">
            Last updated:{" "}
            <time dateTime={meta.dateModified}>{meta.dateModifiedLabel}</time> · By
            PakLearners Editorial Team
          </p>
          {intro.map((p) => (
            <p key={p} className="text-blue-100/90 max-w-3xl text-sm md:text-base leading-relaxed mb-6">
              {p}
            </p>
          ))}
          <div className="flex flex-wrap gap-3">
            <a
              href={meta.pdfPath}
              download
              className="inline-flex items-center gap-2 bg-orange-500 text-white text-sm font-bold px-5 py-3 rounded-xl hover:bg-orange-600"
            >
              <FaFilePdf size={13} aria-hidden="true" /> Download Matric Jobs Guide (PDF)
            </a>
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 bg-white text-[#1565C0] text-sm font-bold px-5 py-3 rounded-xl hover:bg-blue-50"
            >
              Latest Job Ads <FaArrowRight size={11} aria-hidden="true" />
            </Link>
            <Link
              href="/past-papers"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white text-sm font-bold px-5 py-3 rounded-xl hover:bg-white/20"
            >
              Past Papers
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-6 -mt-8 pb-16 space-y-8">
        <div className="grid md:grid-cols-2 gap-6">
          <nav
            aria-label="Table of contents"
            className="bg-white rounded-2xl shadow-xl border border-slate-100 p-5 sm:p-8"
          >
            <p className="text-xs font-black uppercase tracking-[0.15em] text-slate-400 mb-4">
              Table of Contents
            </p>
            <ol className="space-y-2 text-sm list-decimal list-inside text-slate-700">
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="font-semibold hover:text-[#1565C0] hover:underline">
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-5 sm:p-8">
            <p className="text-xs font-black uppercase tracking-[0.15em] text-slate-400 mb-4">
              Matric Test Resources
            </p>
            <div className="grid grid-cols-1 gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="group flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 bg-slate-50 border border-slate-100 text-slate-800 hover:border-blue-200 hover:bg-blue-50/60 transition-all"
                >
                  <span className="text-sm font-bold">{link.name}</span>
                  <FaArrowRight
                    size={11}
                    className="text-slate-300 group-hover:text-[#1565C0] transition-all"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm scroll-mt-24"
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
          id="faq"
          className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm scroll-mt-24"
        >
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-4">Matric level jobs FAQs</h2>
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <details
                key={faq.q}
                open={i === 0}
                className="group border border-slate-100 rounded-xl overflow-hidden"
              >
                <summary className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left bg-slate-50 hover:bg-slate-100/80 transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <h3 className="text-sm font-bold text-slate-900">{faq.q}</h3>
                  <FaChevronDown
                    size={12}
                    className="text-slate-400 shrink-0 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-4 py-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-white">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section
          id="download"
          className="bg-blue-50 rounded-2xl border border-blue-100 p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <p className="text-base font-black text-slate-900">Save this guide for offline study</p>
            <p className="text-sm text-slate-600">
              Download the full matric jobs guide as a free PDF, with a printable application checklist.
            </p>
          </div>
          <a
            href={meta.pdfPath}
            download
            className="inline-flex items-center justify-center gap-2 bg-[#1565C0] text-white text-sm font-bold px-5 py-3 rounded-xl hover:bg-[#0d47a1] shrink-0"
          >
            <FaFilePdf size={13} aria-hidden="true" /> Download PDF
          </a>
        </section>

        <aside
          id="disclaimer"
          className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900 leading-relaxed scroll-mt-24"
        >
          <h2 className="text-base font-black mb-2">Disclaimer</h2>
          <p>
            <RichText text={disclaimer} />
          </p>
        </aside>
      </div>
    </div>
  );
}
