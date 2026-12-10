import GovernmentExamsPillar from "@/Components/GovernmentExamsPillar";
import JsonLd from "@/seo/JsonLd";
import FaqSchema from "@/seo/FaqSchema";
import { buildPageMetadata } from "@/seo/buildPageMetadata";
import { absoluteUrl, siteConfig } from "@/data/siteConfig";
import { geMeta, geFaqs } from "@/data/governmentExamsPillar";
import { getJobs } from "@/lib/mcqData";

/** Latest job adverts are fetched on the server and refreshed hourly. */
export const revalidate = 3600;

// One title/description set for <title>, meta, Open Graph and Twitter.
export const metadata = buildPageMetadata({
  title: geMeta.title,
  description: geMeta.description,
  path: geMeta.path,
});

const pageUrl = absoluteUrl(geMeta.path);

export default async function Page() {
  const jobList = (await getJobs()) || [];
  const jobs = jobList.slice(0, 5).map((job) => ({
    id: String(job._id),
    title: (job.jobTitle || "Job update").trim(),
    organization: (job.organization || "").trim(),
    createdAt: job.createdAt || null,
    deadline: job.deadline || null,
  }));

  return (
    <>
      <JsonLd
        id="schema-webpage-government-exams"
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          name: geMeta.h1,
          url: pageUrl,
          description: geMeta.description,
          inLanguage: "en",
          dateModified: geMeta.dateModified,
          isPartOf: { "@id": absoluteUrl("/#organization") },
        }}
      />
      <JsonLd
        id="schema-article-government-exams"
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: geMeta.h1,
          description: geMeta.description,
          author: { "@type": "Organization", name: "PakLearners Editorial Team" },
          publisher: {
            "@type": "Organization",
            name: siteConfig.name,
            url: absoluteUrl("/"),
            logo: { "@type": "ImageObject", url: absoluteUrl(siteConfig.logoPath) },
          },
          datePublished: geMeta.datePublished,
          dateModified: geMeta.dateModified,
          mainEntityOfPage: pageUrl,
          about: "Government exams in Pakistan",
        }}
      />
      <JsonLd
        id="schema-breadcrumb-government-exams"
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Government Exams", item: pageUrl },
          ],
        }}
      />
      <FaqSchema id="schema-faq-government-exams" faqs={geFaqs} />
      <GovernmentExamsPillar jobs={jobs} />
    </>
  );
}
