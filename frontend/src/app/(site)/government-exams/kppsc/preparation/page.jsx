import KppscGuidePillar from "@/Components/KppscGuidePillar";
import JsonLd from "@/seo/JsonLd";
import FaqSchema from "@/seo/FaqSchema";
import { buildBreadcrumbSchema } from "@/seo/buildBreadcrumbSchema";
import { absoluteUrl, siteConfig } from "@/data/siteConfig";
import { kppscPreparationGuide } from "@/data/kppscPreparationGuide";

const { meta, faqs } = kppscPreparationGuide;
const { path, h1, title, description, datePublished, dateModified } = meta;

export const metadata = {
  // Layout template appends " | PakLearners" (total stays under 60 chars).
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title: `${title} | PakLearners`,
    description,
    url: path,
    type: "article",
    siteName: siteConfig.name,
    locale: "en_PK",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | PakLearners`,
    description,
  },
};

const pageUrl = absoluteUrl(path);
const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Government Exams", path: "/government-exams" },
  { name: "KPPSC", path: "/government-exams/kppsc" },
  { name: "Preparation", path },
];
const author = { "@type": "Organization", name: "PakLearners Editorial Team" };

export default function KppscPreparationPage() {
  return (
    <>
      <JsonLd
        id="schema-webpage-kppsc-preparation"
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: h1,
          url: pageUrl,
          description,
          inLanguage: "en",
          dateModified,
          about: { "@type": "Thing", name: "KPPSC Exam Preparation" },
          isPartOf: { "@id": absoluteUrl("/#organization") },
        }}
      />
      <JsonLd
        id="schema-article-kppsc-preparation"
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: h1,
          description,
          author,
          publisher: {
            "@type": "Organization",
            name: siteConfig.name,
            url: absoluteUrl("/"),
            logo: { "@type": "ImageObject", url: absoluteUrl(siteConfig.logoPath) },
          },
          datePublished,
          dateModified,
          inLanguage: "en",
          mainEntityOfPage: pageUrl,
          about: "KPPSC Exam Preparation",
        }}
      />
      <JsonLd
        id="schema-learningresource-kppsc-preparation"
        data={{
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: h1,
          description,
          learningResourceType: "Guide",
          educationalLevel: "Adult education",
          inLanguage: "en",
          url: pageUrl,
          author,
          dateModified,
        }}
      />
      <JsonLd id="schema-breadcrumb-kppsc-preparation" data={buildBreadcrumbSchema(breadcrumbs)} />
      <FaqSchema id="schema-faq-kppsc-preparation" faqs={faqs} />
      <KppscGuidePillar guide={kppscPreparationGuide} />
    </>
  );
}
