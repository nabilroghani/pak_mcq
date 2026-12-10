import Breadcrumbs from "@/Components/Breadcrumbs";
import JsonLd from "@/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/seo/buildBreadcrumbSchema";

/**
 * Server-rendered page header (breadcrumb + H1 + intro) in the site's hub style.
 * Also emits matching BreadcrumbList JSON-LD.
 */
export default function PageHero({ id, breadcrumbs, eyebrow, title, children }) {
  return (
    <>
      <JsonLd id={`schema-breadcrumb-${id}`} data={buildBreadcrumbSchema(breadcrumbs)} />
      <div className="bg-gradient-to-br from-[#0d47a1] via-[#1565C0] to-slate-900 px-6 py-12 md:py-14 text-white relative overflow-hidden rounded-b-[2rem]">
        <div className="relative z-10 max-w-5xl mx-auto">
          <Breadcrumbs items={breadcrumbs.map((b, i, all) => (i === all.length - 1 ? { name: b.name } : b))} variant="light" />
          {eyebrow ? (
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-300 mb-2">{eyebrow}</p>
          ) : null}
          <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-4">{title}</h1>
          <div className="text-blue-100/85 max-w-3xl text-sm md:text-base leading-relaxed space-y-3">{children}</div>
        </div>
      </div>
    </>
  );
}
