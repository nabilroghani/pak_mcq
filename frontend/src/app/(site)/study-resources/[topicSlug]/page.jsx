import { notFound } from "next/navigation";
import ResourceHub from "@/Components/ResourceHub";
import FaqSchema from "@/seo/FaqSchema";
import JsonLd from "@/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/seo/buildBreadcrumbSchema";
import { buildTopicPillarMetadata } from "@/seo/buildPageMetadata";
import { studyResourcePillars } from "@/data/siteStructure";
import { getTopicHubData } from "@/lib/hubData";
import { getHubContent } from "@/data/hubContent";
import { studyResourcePages } from "@/data/studyResources";
import StudyResourcePage, { studyResourceMetadata } from "@/Components/StudyResourcePage";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(studyResourcePillars).map((topicSlug) => ({ topicSlug }));
}

export async function generateMetadata({ params, searchParams }) {
  const { topicSlug } = await params;
  if (studyResourcePages[topicSlug?.toLowerCase()]) return studyResourceMetadata(topicSlug.toLowerCase(), searchParams);
  const item = studyResourcePillars[topicSlug?.toLowerCase()];
  if (!item) return {};
  return buildTopicPillarMetadata(item, "/study-resources");
}

export default async function Page({ params, searchParams }) {
  const { topicSlug } = await params;
  // Upgraded pages: server-rendered list of real items + static guidance (see @/data/studyResources).
  if (studyResourcePages[topicSlug?.toLowerCase()]) {
    return <StudyResourcePage slug={topicSlug.toLowerCase()} searchParams={searchParams} />;
  }
  const data = await getTopicHubData("study-resources", topicSlug?.toLowerCase());
  if (!data) notFound();
  const content = getHubContent("study-resources", data.slug);

  return (
    <>
      <JsonLd id="schema-breadcrumb-study-resources-topic" data={buildBreadcrumbSchema(data.breadcrumbs)} />
      {content.faqs?.length ? <FaqSchema id="schema-faq-study-resources-topic" faqs={content.faqs} /> : null}
      <ResourceHub data={data} content={content} parentLabel="All Study Resources" parentPath="/study-resources" />
    </>
  );
}
