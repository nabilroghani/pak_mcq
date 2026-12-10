import MatricJobsPillar from "@/Components/MatricJobsPillar";
import JsonLd from "@/seo/JsonLd";
import FaqSchema from "@/seo/FaqSchema";
import { buildBreadcrumbSchema } from "@/seo/buildBreadcrumbSchema";
import { absoluteUrl, siteConfig } from "@/data/siteConfig";
import { matricGuideMeta, matricGuideFaqs } from "@/data/matricJobsGuide";

const { path, h1, title, description, datePublished, dateModified } = matricGuideMeta;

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
  { name: "Matric Level Jobs", path },
];

export default function MatricLevelJobsPage() {
  return (
    <>
      <JsonLd
        id="schema-webpage-matric"
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: h1,
          url: pageUrl,
          description,
          inLanguage: "en",
          dateModified,
          about: { "@type": "Thing", name: "Matric level government jobs in Pakistan" },
          isPartOf: { "@id": absoluteUrl("/#organization") },
        }}
      />
      <JsonLd
        id="schema-article-matric"
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: h1,
          description,
          author: { "@type": "Organization", name: "PakLearners Editorial Team" },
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
          about: "Matric level government jobs in Pakistan",
        }}
      />
      <JsonLd id="schema-breadcrumb-matric" data={buildBreadcrumbSchema(breadcrumbs)} />
      <FaqSchema id="schema-faq-matric" faqs={matricGuideFaqs} />
      <MatricJobsPillar />
    </>
  );
}
