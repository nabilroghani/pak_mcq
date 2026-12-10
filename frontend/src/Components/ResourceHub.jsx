import Link from "next/link";
import { FaArrowLeft, FaChevronRight, FaChevronDown, FaExternalLinkAlt } from "react-icons/fa";
import Breadcrumbs from "@/Components/Breadcrumbs";

/**
 * Server-rendered hub page used by exam hubs (/mcqs/:exam, /past-papers/:exam, /online-tests/:exam)
 * and topic hubs (/current-affairs/:topic, /study-resources/:topic).
 * Every list is real data rendered into the HTML — no client fetch, no placeholders.
 */
export function LinkGrid({ items }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {items.map((item) => (
        <li key={item.path}>
          <Link
            href={item.path}
            className="group flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 bg-slate-50 border border-slate-100 text-slate-800 hover:border-blue-200 hover:bg-blue-50/60 transition-all"
          >
            <span className="min-w-0">
              <span className="block text-sm font-bold group-hover:text-[#1565C0]">{item.name}</span>
              {item.note ? (
                item.date ? (
                  <time dateTime={item.date} className="block text-[11px] text-slate-500 mt-0.5">{item.note}</time>
                ) : (
                  <span className="block text-[11px] text-slate-500 mt-0.5">{item.note}</span>
                )
              ) : null}
            </span>
            <FaChevronRight size={12} className="text-slate-300 group-hover:text-[#1565C0] shrink-0" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Card({ id, title, children }) {
  return (
    <section id={id} className="bg-white rounded-2xl border border-slate-100 p-5 sm:p-8 shadow-sm scroll-mt-24">
      <h2 className="text-lg md:text-xl font-black text-slate-900 mb-4">{title}</h2>
      {children}
    </section>
  );
}

export default function ResourceHub({ data, content = {}, parentLabel, parentPath }) {
  const { intro = [], howTo = [], faqs = [], officialNote } = content;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-br from-[#0d47a1] via-[#1565C0] to-slate-900 px-6 py-12 md:py-16 text-white relative overflow-hidden rounded-b-[2rem]">
        <div className="relative z-10 max-w-5xl mx-auto">
          <Breadcrumbs items={data.breadcrumbs.map((b, i, all) => (i === all.length - 1 ? { name: b.name } : b))} variant="light" />
          <Link
            href={parentPath}
            className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-sky-300 hover:text-white transition-colors mb-4"
          >
            <FaArrowLeft size={10} /> {parentLabel}
          </Link>
          {data.fullName ? (
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-300 mb-2">{data.fullName}</p>
          ) : null}
          <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-4">{data.headline}</h1>
          <p className="text-blue-100/80 max-w-2xl text-sm md:text-base leading-relaxed">{data.description}</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-8 pb-16 space-y-6">
        {intro.length > 0 && (
          <section className="bg-white rounded-2xl shadow-xl border border-slate-100 p-5 sm:p-8">
            <h2 className="text-lg md:text-xl font-black text-slate-900 mb-4">{content.introTitle || `About ${data.headline}`}</h2>
            <div className="space-y-4 text-sm md:text-[15px] text-slate-600 leading-relaxed">
              {intro.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </section>
        )}

        {data.groups.map((group) =>
          group.items.length > 0 ? (
            <Card key={group.id} id={group.id} title={group.title}>
              <LinkGrid items={group.items} />
            </Card>
          ) : null
        )}

        {howTo.length > 0 && (
          <Card id="how-to-use" title="How to Use This Section">
            <ol className="list-decimal pl-5 space-y-2 text-sm md:text-[15px] text-slate-600 leading-relaxed">
              {howTo.map((step) => (
                <li key={step.slice(0, 40)}>{step}</li>
              ))}
            </ol>
          </Card>
        )}

        {data.officialSite ? (
          <Card id="official-source" title={`Official ${data.name} Website`}>
            <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed">
              {officialNote ||
                `Dates, fees, age limits, eligibility and syllabus details change with every advertisement. Always check the official advertisement on the ${data.name} website before you apply or plan your preparation.`}{" "}
              <a
                href={data.officialSite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#1565C0] hover:underline"
              >
                {data.officialSite.replace(/^https?:\/\//, "")}
                <FaExternalLinkAlt size={10} aria-hidden="true" />
              </a>
            </p>
          </Card>
        ) : null}

        {faqs.length > 0 && (
          <Card id="faqs" title="Frequently Asked Questions">
            <div className="space-y-2">
              {faqs.map((faq) => (
                <details key={faq.q} className="group border border-slate-100 rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-3 px-4 py-3.5 bg-slate-50 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="text-sm font-bold text-slate-900">{faq.q}</span>
                    <FaChevronDown size={12} className="text-slate-400 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="px-4 py-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100">{faq.a}</p>
                </details>
              ))}
            </div>
          </Card>
        )}

        {data.related.length > 0 && (
          <Card id="related-guides" title="Related Guides">
            <LinkGrid items={data.related} />
          </Card>
        )}
      </div>
    </div>
  );
}
