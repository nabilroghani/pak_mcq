import { notFound } from "next/navigation";
import ResourceHub from "@/Components/ResourceHub";
import FaqSchema from "@/seo/FaqSchema";
import JsonLd from "@/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/seo/buildBreadcrumbSchema";
import { buildTopicPillarMetadata } from "@/seo/buildPageMetadata";
import { currentAffairsPillars } from "@/data/siteStructure";
import { getTopicHubData } from "@/lib/hubData";
import { getHubContent } from "@/data/hubContent";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  // /current-affairs/daily has its own route (app/(site)/current-affairs/daily/page.jsx).
  return Object.keys(currentAffairsPillars)
    .filter((topicSlug) => topicSlug !== "daily")
    .map((topicSlug) => ({ topicSlug }));
}

export async function generateMetadata({ params }) {
  const { topicSlug } = await params;
  const item = currentAffairsPillars[topicSlug?.toLowerCase()];
  if (!item) return {};
  return buildTopicPillarMetadata(item, "/current-affairs");
}

export default async function Page({ params }) {
  const { topicSlug } = await params;
  const data = await getTopicHubData("current-affairs", topicSlug?.toLowerCase());
  if (!data) notFound();
  const content = getHubContent("current-affairs", data.slug);

  return (
    <>
      <JsonLd id="schema-breadcrumb-current-affairs-topic" data={buildBreadcrumbSchema(data.breadcrumbs)} />
      {content.faqs?.length ? <FaqSchema id="schema-faq-current-affairs-topic" faqs={content.faqs} /> : null}
      <ResourceHub data={data} content={content} parentLabel="All Current Affairs" parentPath="/current-affairs" />
    </>
  );
}
