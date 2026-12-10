import { notFound } from "next/navigation";
import DailyCurrentAffairsContent, { dailyCaBreadcrumbs } from "@/Components/DailyCurrentAffairsContent";
import JsonLd from "@/seo/JsonLd";
import FaqSchema from "@/seo/FaqSchema";
import { buildBreadcrumbSchema } from "@/seo/buildBreadcrumbSchema";
import { buildPageMetadata } from "@/seo/buildPageMetadata";
import { absoluteUrl } from "@/data/siteConfig";
import { dailyCaMeta, dailyCaFaqs } from "@/data/dailyCurrentAffairsPage";
import { getDailyFeed, parsePage } from "@/lib/dailyCurrentAffairs";

/**
 * Dedicated route for /current-affairs/daily (takes precedence over /current-affairs/[topicSlug]).
 * Data comes from the MCQ API through the shared data cache, revalidated hourly.
 * ?page=N makes the route render per request, but the underlying data is still cached for an hour.
 */
export const revalidate = 3600;

const { path, h1, title, description, perPage } = dailyCaMeta;

export async function generateMetadata({ searchParams }) {
  const page = parsePage((await searchParams)?.page);
  if (!page) return {};
  const pagePath = page > 1 ? `${path}?page=${page}` : path;
  return buildPageMetadata({
    title: page > 1 ? `${title} – Page ${page}` : title,
    description,
    path: pagePath,
  });
}

export default async function DailyCurrentAffairsPage({ searchParams }) {
  const page = parsePage((await searchParams)?.page);
  if (!page) notFound();

  const feed = await getDailyFeed();
  const totalPages = Math.max(1, Math.ceil(feed.items.length / perPage));
  if (page > totalPages) notFound();

  const pageUrl = absoluteUrl(page > 1 ? `${path}?page=${page}` : path);
  const pageItems = feed.items.slice((page - 1) * perPage, page * perPage);
  const dateModified = feed.newest ? String(feed.newest).slice(0, 10) : undefined;

  return (
    <>
      <JsonLd
        id="schema-webpage-daily-ca"
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          name: h1,
          url: pageUrl,
          description,
          inLanguage: "en",
          ...(dateModified ? { dateModified } : {}),
          isPartOf: { "@id": absoluteUrl("/#organization") },
        }}
      />
      <JsonLd
        id="schema-collection-daily-ca"
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${pageUrl}#collection`,
          name: page > 1 ? `${h1} (Page ${page})` : h1,
          url: pageUrl,
          description,
          inLanguage: "en",
          ...(dateModified ? { dateModified } : {}),
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: pageItems.length,
            itemListOrder: "https://schema.org/ItemListOrderDescending",
            itemListElement: pageItems.map((item, i) => ({
              "@type": "ListItem",
              position: (page - 1) * perPage + i + 1,
              name: item.question,
            })),
          },
        }}
      />
      <JsonLd id="schema-breadcrumb-daily-ca" data={buildBreadcrumbSchema(dailyCaBreadcrumbs)} />
      <FaqSchema id="schema-faq-daily-ca" faqs={dailyCaFaqs} />
      <DailyCurrentAffairsContent feed={feed} page={page} />
    </>
  );
}
