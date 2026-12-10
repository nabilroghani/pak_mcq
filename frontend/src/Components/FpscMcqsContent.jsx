import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaCheck, FaChevronDown, FaFilePdf } from "react-icons/fa";
import Breadcrumbs from "@/Components/Breadcrumbs";
import {
  fpscMcqsMeta,
  fpscMcqsIntro,
  fpscMcqsSections,
  fpscSubjects,
  fpscSampleMcqs,
  fpscMcqsFaqs,
  fpscMcqsDisclaimer,
} from "@/data/fpscMcqsPage";

/**
 * /mcqs/fpsc — server component, same visual language as the MOD/KPPSC MCQ pillars.
 * Every section, sample MCQ answer and FAQ answer is in the raw HTML.
 */

const linkClass = "font-bold text-[#1565C0] hover:underline";
const KEYS = ["A", "B", "C", "D"];

/** Renders "[text](href)" links and "**bold**" inside a plain string. */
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
    } else if (href.startsWith("http")) {
      parts.push(
        <a key={i++} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {label}
        </a>
      );
    } else {
      parts.push(
        <Link key={i++} href={href} className={linkClass}>
          {label}
        </Link>
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function SubjectGrid() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {fpscSubjects.map((s) => (
        <Link
          key={s.path}
          href={s.path}
          className="group rounded-xl border border-slate-100 bg-slate-50 px-4 py-3.5 hover:border-blue-200 hover:bg-blue-50/60 transition-all"
        >
          <span className="flex items-center justify-between gap-2 text-sm font-bold text-slate-900">
            {s.name}
            <FaArrowRight
              size={11}
              className="text-slate-300 group-hover:text-[#1565C0] transition-all shrink-0"
              aria-hidden="true"
            />
          </span>
          <span className="block text-xs text-slate-500 mt-1">{s.note}</span>
        </Link>
      ))}
    </div>
  );
}

function SampleMcqs() {
  return (
    <ol className="space-y-4">
      {fpscSampleMcqs.map((mcq, index) => (
        <li key={mcq.id} className="rounded-xl border border-slate-100 bg-slate-50/60 overflow-hidden">
          <div className="px-5 pt-4 pb-3 flex items-start gap-3">
            <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-[#1565C0] text-white text-xs font-black flex items-center justify-center">
              {index + 1}
            </span>
            <div className="flex-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
                {mcq.subject}
              </p>
              <h3 className="text-sm font-bold text-slate-900 leading-snug">{mcq.question}</h3>
            </div>
          </div>
          <ul className="px-5 pb-4 grid sm:grid-cols-2 gap-2">
            {mcq.options.map((opt, oi) => (
              <li
                key={opt}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm border bg-white border-slate-100 text-slate-700"
              >
                <span className="shrink-0 w-5 h-5 rounded-full text-[11px] font-black flex items-center justify-center bg-slate-100 text-slate-500">
                  {KEYS[oi]}
                </span>
                {opt}
              </li>
            ))}
          </ul>
          <details className="group mx-5 mb-4">
            <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden inline-flex items-center gap-2 text-xs font-black uppercase tracking-wide text-[#1565C0]">
              Show answer
              <FaChevronDown size={10} className="transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="mt-2 rounded-lg bg-emerald-50 border border-emerald-100 px-4 py-2.5 text-sm text-emerald-800 font-bold flex items-center gap-2">
              <FaCheck size={11} aria-hidden="true" />
              Answer: {KEYS[mcq.options.indexOf(mcq.answer)]}) {mcq.answer}
            </p>
          </details>
        </li>
      ))}
    </ol>
  );
}

function Block({ block }) {
  if (block.type === "subjects") return <SubjectGrid />;
  if (block.type === "samples") return <SampleMcqs />;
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

export const fpscMcqsBreadcrumbs = [
  { name: "Home", path: "/" },
  { name: "MCQs", path: "/mcqs" },
  { name: "FPSC MCQs", path: "/mcqs/fpsc" },
];

const toc = [
  ...fpscMcqsSections.map((s) => ({ id: s.id, title: s.title })),
  { id: "faq", title: "FPSC MCQs FAQs" },
];

export default function FpscMcqsContent() {
  return (
    <div className="bg-slate-50 text-slate-800">
      <div className="bg-gradient-to-br from-[#0d47a1] via-[#1565C0] to-slate-900 px-4 md:px-6 py-12 md:py-16 text-white relative overflow-hidden rounded-b-[2rem]">
        <div className="relative z-10 max-w-5xl mx-auto">
          <Breadcrumbs
            items={fpscMcqsBreadcrumbs.map((b, i, arr) => (i === arr.length - 1 ? { name: b.name } : b))}
            variant="light"
          />
          <Link
            href="/mcqs"
            className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-sky-300 hover:text-white transition-colors mb-4"
          >
            <FaArrowLeft size={10} aria-hidden="true" /> All MCQs
          </Link>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-300 mb-2">
            Federal Public Service Commission · Test practice
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-3 leading-tight max-w-4xl">
            {fpscMcqsMeta.h1}
          </h1>
          <p className="text-xs text-blue-100/80 mb-4">
            Last updated:{" "}
            <time dateTime={fpscMcqsMeta.dateModified}>{fpscMcqsMeta.dateModifiedLabel}</time> · By
            PakLearners Editorial Team
          </p>
          {fpscMcqsIntro.map((p) => (
            <p key={p} className="text-blue-100/90 max-w-3xl text-sm md:text-base leading-relaxed mb-6">
              {p}
            </p>
          ))}
          <div className="flex flex-wrap gap-3">
            <a
              href={fpscMcqsMeta.pdfPath}
              download
              className="inline-flex items-center gap-2 bg-orange-500 text-white text-sm font-bold px-5 py-3 rounded-xl hover:bg-orange-600"
            >
              <FaFilePdf size={13} aria-hidden="true" /> Download FPSC MCQs (PDF)
            </a>
            <a
              href="#sample-mcqs"
              className="inline-flex items-center gap-2 bg-white text-[#1565C0] text-sm font-bold px-5 py-3 rounded-xl hover:bg-blue-50"
            >
              Try 10 Sample MCQs <FaArrowRight size={11} aria-hidden="true" />
            </a>
            <Link
              href="/online-tests/fpsc"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white text-sm font-bold px-5 py-3 rounded-xl hover:bg-white/20"
            >
              Take a Timed FPSC Test
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-6 -mt-8 pb-16 space-y-8">
        <nav
          aria-label="Table of contents"
          className="bg-white rounded-2xl shadow-xl border border-slate-100 p-5 sm:p-8"
        >
          <p className="text-xs font-black uppercase tracking-[0.15em] text-slate-400 mb-4">On this page</p>
          <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm list-decimal list-inside text-slate-700">
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="font-semibold hover:text-[#1565C0] hover:underline">
                  {item.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {fpscMcqsSections.map((section) => (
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
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-4">FPSC MCQs FAQs</h2>
          <div className="space-y-2">
            {fpscMcqsFaqs.map((faq, i) => (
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
            <p className="text-base font-black text-slate-900">Practise offline with the PDF</p>
            <p className="text-sm text-slate-600">
              Download this page with all 10 sample MCQs and an answer key at the end. Free to print.
            </p>
          </div>
          <a
            href={fpscMcqsMeta.pdfPath}
            download
            className="inline-flex items-center justify-center gap-2 bg-[#1565C0] text-white text-sm font-bold px-5 py-3 rounded-xl hover:bg-[#0d47a1] shrink-0"
          >
            <FaFilePdf size={13} aria-hidden="true" /> Download PDF
          </a>
        </section>

        <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900 leading-relaxed">
          <p>
            <RichText text={fpscMcqsDisclaimer} />
          </p>
        </aside>
      </div>
    </div>
  );
}
