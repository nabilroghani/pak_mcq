import Link from "next/link";
import { notFound } from "next/navigation";
import { FaChevronDown, FaCheck, FaArrowRight, FaArrowLeft, FaFilePdf, FaExternalLinkAlt } from "react-icons/fa";
import Breadcrumbs from "@/Components/Breadcrumbs";
import JsonLd from "@/seo/JsonLd";
import FaqSchema from "@/seo/FaqSchema";
import { buildBreadcrumbSchema } from "@/seo/buildBreadcrumbSchema";
import { buildPageMetadata } from "@/seo/buildPageMetadata";
import { absoluteUrl } from "@/data/siteConfig";
import { studyResourcePages } from "@/data/studyResources";
import { getStudyItems, parseStudyPage, formatStudyDate, STUDY_PAGE_SIZE } from "@/lib/studyResources";

/**
 * Server-rendered /study-resources pages (hub + sub-pages).
 * Static text: @/data/studyResources/*. Items: @/lib/studyResources (real items only).
 * Pagination: ?page=N with real <a href> links; invalid or out-of-range pages return 404.
 */

const linkClass = "font-bold text-[#1565C0] hover:underline";

const KIND_LABEL = { guide: "Guide", blog: "Article", pdf: "PDF download", book: "Book", bank: "MCQ bank" };

function RichText({ text }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let match;
  let i = 0;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [, label, href, bold] = match;
    if (bold) parts.push(<strong key={i++} className="text-slate-900">{bold}</strong>);
    else if (href.startsWith("http"))
      parts.push(
        <a key={i++} href={href} className={linkClass} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      );
    else
      parts.push(
        <Link key={i++} href={href} className={linkClass}>
          {label}
        </Link>
      );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function Block({ block }) {
  if (block.type === "ol") {
    return (
      <ol className="space-y-2 list-decimal list-outside pl-5">
        {block.items.map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
      </ol>
    );
  }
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

function Section({ section }) {
  return (
    <section id={section.id} className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm scroll-mt-24">
      <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-4">{section.title}</h2>
      <div className="space-y-4 text-sm md:text-[15px] text-slate-600 leading-relaxed">
        {section.blocks.map((block, i) => (
          <Block key={`${section.id}-${i}`} block={block} />
        ))}
      </div>
    </section>
  );
}

function ItemCard({ item }) {
  const date = formatStudyDate(item.date);
  const linkProps = item.download
    ? { download: true }
    : item.external
      ? { target: "_blank", rel: "noopener noreferrer" }
      : {};
  const Title = item.download || item.external ? "a" : Link;
  return (
    <li className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-4">
      <div className="flex flex-wrap items-center gap-2 mb-1.5 text-[11px] font-bold uppercase tracking-wide">
        <span className="rounded-full bg-blue-50 text-[#1565C0] px-2 py-0.5">{KIND_LABEL[item.kind] || "Resource"}</span>
        {item.tag ? <span className="rounded-full bg-white border border-slate-200 text-slate-600 px-2 py-0.5">{item.tag}</span> : null}
        {date ? (
          <span className="text-slate-400 normal-case font-semibold">
            Updated <time dateTime={String(item.date).slice(0, 10)}>{date}</time>
          </span>
        ) : null}
      </div>
      <h3 className="text-sm md:text-base font-black text-slate-900">
        <Title href={item.href} {...linkProps} className="hover:text-[#1565C0] inline-flex items-center gap-2">
          {item.download ? <FaFilePdf className="text-orange-500 shrink-0" size={13} aria-hidden="true" /> : null}
          {item.title}
          {item.external ? <FaExternalLinkAlt className="text-slate-400 shrink-0" size={10} aria-hidden="true" /> : null}
        </Title>
      </h3>
      {item.description ? <p className="text-sm text-slate-600 leading-relaxed mt-1">{item.description}</p> : null}
    </li>
  );
}

function Pagination({ basePath, page, totalPages }) {
  if (totalPages <= 1) return null;
  const href = (n) => (n > 1 ? `${basePath}?page=${n}` : basePath);
  return (
    <nav aria-label="Pagination" className="mt-6 flex flex-wrap items-center gap-2 text-sm font-bold">
      {page > 1 ? (
        <a href={href(page - 1)} rel="prev" className="px-3 py-2 rounded-lg border border-slate-200 bg-white hover:border-[#1565C0]">
          ← Previous
        </a>
      ) : null}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) =>
        n === page ? (
          <span key={n} aria-current="page" className="px-3 py-2 rounded-lg bg-[#1565C0] text-white">
            {n}
          </span>
        ) : (
          <a key={n} href={href(n)} className="px-3 py-2 rounded-lg border border-slate-200 bg-white hover:border-[#1565C0]">
            {n}
          </a>
        )
      )}
      {page < totalPages ? (
        <a href={href(page + 1)} rel="next" className="px-3 py-2 rounded-lg border border-slate-200 bg-white hover:border-[#1565C0]">
          Next →
        </a>
      ) : null}
    </nav>
  );
}

const breadcrumbsFor = (cfg) => [
  { name: "Home", path: "/" },
  { name: "Study Resources", path: "/study-resources" },
  ...(cfg.crumb ? [{ name: cfg.crumb, path: cfg.path }] : []),
];

const LEAD_IDS = ["how-to-use", "common-mistakes"];

/** Metadata with a self-canonical per page (?page=N on later pages). */
export async function studyResourceMetadata(slug, searchParams) {
  const cfg = studyResourcePages[slug];
  if (!cfg) return {};
  const page = parseStudyPage((await searchParams)?.page);
  if (!page) return {};
  return buildPageMetadata({
    title: page > 1 ? `${cfg.meta.title} – Page ${page}` : cfg.meta.title,
    description: cfg.meta.description,
    path: page > 1 ? `${cfg.path}?page=${page}` : cfg.path,
  });
}

export default async function StudyResourcePage({ slug, searchParams }) {
  const cfg = studyResourcePages[slug];
  if (!cfg) notFound();
  const page = parseStudyPage((await searchParams)?.page);
  if (!page) notFound();

  const data = await getStudyItems(slug);
  const totalPages = Math.max(1, Math.ceil(data.items.length / STUDY_PAGE_SIZE));
  if (page > totalPages) notFound();
  const pageItems = data.items.slice((page - 1) * STUDY_PAGE_SIZE, page * STUDY_PAGE_SIZE);

  const pageUrl = absoluteUrl(page > 1 ? `${cfg.path}?page=${page}` : cfg.path);
  const newest = data.newest ? String(data.newest).slice(0, 10) : null;
  const breadcrumbs = breadcrumbsFor(cfg);
  const leadSections = cfg.sections.filter((s) => !LEAD_IDS.includes(s.id));
  const tailSections = cfg.sections.filter((s) => LEAD_IDS.includes(s.id));
  const toc = [
    ...leadSections.map((s) => ({ id: s.id, title: s.title })),
    { id: "materials", title: cfg.listTitle },
    ...tailSections.map((s) => ({ id: s.id, title: s.title })),
    { id: "faq", title: "FAQs" },
    { id: "download", title: "Download" },
  ];
  const kind = slug.replace(/[^a-z-]/g, "");

  return (
    <>
      <JsonLd
        id={`schema-webpage-sr-${kind}`}
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          name: cfg.meta.h1,
          url: pageUrl,
          description: cfg.meta.description,
          inLanguage: "en",
          ...(newest ? { dateModified: newest } : {}),
          isPartOf: { "@id": absoluteUrl("/#organization") },
        }}
      />
      <JsonLd
        id={`schema-collection-sr-${kind}`}
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${pageUrl}#collection`,
          name: page > 1 ? `${cfg.meta.h1} (Page ${page})` : cfg.meta.h1,
          url: pageUrl,
          description: cfg.meta.description,
          inLanguage: "en",
          ...(newest ? { dateModified: newest } : {}),
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: pageItems.length,
            itemListElement: pageItems.map((item, i) => ({
              "@type": "ListItem",
              position: (page - 1) * STUDY_PAGE_SIZE + i + 1,
              name: item.title,
              url: item.href.startsWith("http") ? item.href : absoluteUrl(item.href),
            })),
          },
        }}
      />
      <JsonLd id={`schema-breadcrumb-sr-${kind}`} data={buildBreadcrumbSchema(breadcrumbs)} />
      <FaqSchema id={`schema-faq-sr-${kind}`} faqs={cfg.faqs} />

      <div className="bg-slate-50 text-slate-800">
        <div className="bg-gradient-to-br from-[#0d47a1] via-[#1565C0] to-slate-900 px-4 md:px-6 py-12 md:py-16 text-white relative overflow-hidden rounded-b-[2rem]">
          <div className="relative z-10 max-w-5xl mx-auto">
            <Breadcrumbs items={breadcrumbs.map((b, i) => (i === breadcrumbs.length - 1 ? { name: b.name } : b))} variant="light" />
            {cfg.crumb ? (
              <Link
                href="/study-resources"
                className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-sky-300 hover:text-white transition-colors mb-4"
              >
                <FaArrowLeft size={10} aria-hidden="true" /> All Study Resources
              </Link>
            ) : null}
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-300 mb-2">{cfg.eyebrow}</p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-3 leading-tight max-w-4xl">
              {cfg.meta.h1}
            </h1>
            {newest ? (
              <p className="text-xs text-blue-100/80 mb-4">
                Last updated: <time dateTime={newest}>{formatStudyDate(newest)}</time> · By PakLearners Editorial Team
              </p>
            ) : null}
            <div className="space-y-3 max-w-3xl mb-6 text-blue-100/90 text-sm md:text-base leading-relaxed [&_a]:text-white [&_a]:underline">
              {cfg.intro.map((p) => (
                <p key={p}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={cfg.pdf.path}
                download
                className="inline-flex items-center gap-2 bg-orange-500 text-white text-sm font-bold px-5 py-3 rounded-xl hover:bg-orange-600"
              >
                <FaFilePdf size={13} aria-hidden="true" /> {cfg.pdf.buttonLabel}
              </a>
              <a
                href="#materials"
                className="inline-flex items-center gap-2 bg-white text-[#1565C0] text-sm font-bold px-5 py-3 rounded-xl hover:bg-blue-50"
              >
                {cfg.listTitle} <FaArrowRight size={11} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 md:px-6 -mt-8 pb-16 space-y-8">
          <nav aria-label="Table of contents" className="bg-white rounded-2xl shadow-xl border border-slate-100 p-5 sm:p-8">
            <p className="text-xs font-black uppercase tracking-[0.15em] text-slate-400 mb-4">On this page</p>
            <ol className="grid sm:grid-cols-2 gap-2 text-sm list-decimal list-inside text-slate-700">
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="font-semibold hover:text-[#1565C0] hover:underline">
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {leadSections.map((s) => (
            <Section key={s.id} section={s} />
          ))}

          <section id="materials" className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm scroll-mt-24">
            <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-2">{cfg.listTitle}</h2>
            <p className="text-sm text-slate-600 mb-5">
              {cfg.listIntro}{" "}
              <span className="text-slate-500">
                {data.items.length} item{data.items.length === 1 ? "" : "s"}
                {totalPages > 1 ? `, page ${page} of ${totalPages}` : ""}.
              </span>
            </p>
            {pageItems.length ? (
              <ul className="space-y-3">
                {pageItems.map((item) => (
                  <ItemCard key={item.id} item={item} />
                ))}
              </ul>
            ) : null}
            <p className="mt-4 text-sm font-semibold text-slate-500">{cfg.emptyNote}</p>
            {cfg.copyright ? (
              <p className="mt-3 text-sm text-slate-600 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
                <RichText text={cfg.copyright} />
              </p>
            ) : null}
            <Pagination basePath={cfg.path} page={page} totalPages={totalPages} />
          </section>

          {tailSections.map((s) => (
            <Section key={s.id} section={s} />
          ))}

          <section id="faq" className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm scroll-mt-24">
            <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-4">Frequently asked questions</h2>
            <div className="space-y-2">
              {cfg.faqs.map((faq, i) => (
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
            id="download"
            className="bg-blue-50 rounded-2xl border border-blue-100 p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 scroll-mt-24"
          >
            <div>
              <h2 className="text-base font-black text-slate-900">Save this page for offline study</h2>
              <p className="text-sm text-slate-600">{cfg.pdf.description}</p>
            </div>
            <a
              href={cfg.pdf.path}
              download
              className="inline-flex items-center justify-center gap-2 bg-[#1565C0] text-white text-sm font-bold px-5 py-3 rounded-xl hover:bg-[#0d47a1] shrink-0"
            >
              <FaFilePdf size={13} aria-hidden="true" /> Download PDF
            </a>
          </section>

          <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900 leading-relaxed">
            <p>
              <RichText text={cfg.disclaimer} />
            </p>
          </aside>
        </div>
      </div>
    </>
  );
}
