import { notFound } from "next/navigation";
import ResourceHub from "@/Components/ResourceHub";
import FaqSchema from "@/seo/FaqSchema";
import JsonLd from "@/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/seo/buildBreadcrumbSchema";
import { buildExamPillarMetadata } from "@/seo/buildPageMetadata";
import { onlineTestPillars } from "@/data/siteStructure";
import { getExamHubData } from "@/lib/hubData";
import { getHubContent, hubSeoTitles } from "@/data/hubContent";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  // mod has its own route; kppsc is redirected to /government-exams/kppsc/online-tests.
  return Object.keys(onlineTestPillars)
    .filter((slug) => slug !== "mod" && slug !== "kppsc")
    .map((examSlug) => ({ examSlug }));
}

export async function generateMetadata({ params }) {
  const { examSlug } = await params;
  const exam = onlineTestPillars[examSlug?.toLowerCase()];
  if (!exam) return {};
  return buildExamPillarMetadata(exam, "/online-tests", "Online Tests", hubSeoTitles[`online-tests/${exam.slug}`]);
}

export default async function Page({ params }) {
  const { examSlug } = await params;
  const data = await getExamHubData("online-tests", examSlug?.toLowerCase());
  if (!data) notFound();
  const content = getHubContent("online-tests", data.slug);

  return (
    <>
      <JsonLd id="schema-breadcrumb-online-tests-exam" data={buildBreadcrumbSchema(data.breadcrumbs)} />
      {content.faqs?.length ? <FaqSchema id="schema-faq-online-tests-exam" faqs={content.faqs} /> : null}
      <ResourceHub data={data} content={content} parentLabel="All Online Tests" parentPath="/online-tests" />
    </>
  );
}
