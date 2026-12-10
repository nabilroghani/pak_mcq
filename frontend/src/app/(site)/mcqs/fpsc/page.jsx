import FpscMcqsContent, { fpscMcqsBreadcrumbs } from "@/Components/FpscMcqsContent";
import JsonLd from "@/seo/JsonLd";
import FaqSchema from "@/seo/FaqSchema";
import { buildBreadcrumbSchema } from "@/seo/buildBreadcrumbSchema";
import { buildPageMetadata } from "@/seo/buildPageMetadata";
import { absoluteUrl } from "@/data/siteConfig";
import { fpscMcqsMeta, fpscMcqsFaqs } from "@/data/fpscMcqsPage";

/**
 * Dedicated static route for /mcqs/fpsc. It takes precedence over
 * /mcqs/[examSlug] for this slug, so the generic hub is not used here.
 */

const { path, h1, title, description, dateModified } = fpscMcqsMeta;

export const metadata = buildPageMetadata({ title, description, path });

export default function FpscMcqsPage() {
  return (
    <>
      <JsonLd
        id="schema-webpage-fpsc-mcqs"
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: h1,
          url: absoluteUrl(path),
          description,
          inLanguage: "en",
          dateModified,
          about: { "@type": "Thing", name: "FPSC MCQs" },
          isPartOf: { "@id": absoluteUrl("/#organization") },
        }}
      />
      <JsonLd id="schema-breadcrumb-fpsc-mcqs" data={buildBreadcrumbSchema(fpscMcqsBreadcrumbs)} />
      <FaqSchema id="schema-faq-fpsc-mcqs" faqs={fpscMcqsFaqs} />
      <FpscMcqsContent />
    </>
  );
}
