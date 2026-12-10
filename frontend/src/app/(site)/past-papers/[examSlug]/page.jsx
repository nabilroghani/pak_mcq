import { notFound } from "next/navigation";
import { PastPaperPillar } from "@/views/SectionPillars";
import ResourceHub from "@/Components/ResourceHub";
import FaqSchema from "@/seo/FaqSchema";
import JsonLd from "@/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/seo/buildBreadcrumbSchema";
import { buildExamPillarMetadata } from "@/seo/buildPageMetadata";
import { pastPaperPillars } from "@/data/siteStructure";
import { getExamHubData } from "@/lib/hubData";
import { getHubContent } from "@/data/hubContent";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(pastPaperPillars)
    .filter((slug) => slug !== "fpsc" && slug !== "ppsc" && slug !== "kppsc" && slug !== "mod")
    .map((examSlug) => ({ examSlug }));
}

export async function generateMetadata({ params }) {
  const { examSlug } = await params;
  const exam = pastPaperPillars[examSlug?.toLowerCase()];
  if (!exam) return {};
  return buildExamPillarMetadata(exam, "/past-papers", "Past Papers – Guide & Practice MCQs");
}

export default async function Page({ params }) {
  const { examSlug } = await params;
  const slug = examSlug?.toLowerCase();

  // AJKPSC has its own hand-written past paper guide.
  if (slug === "ajkpsc") {
    return (
      <>
        <JsonLd
          id="schema-breadcrumb-past-papers-exam"
          data={buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Past Papers", path: "/past-papers" },
            { name: "AJKPSC Past Papers", path: "/past-papers/ajkpsc" },
          ])}
        />
        <PastPaperPillar />
      </>
    );
  }

  const data = await getExamHubData("past-papers", slug);
  if (!data) notFound();
  const content = getHubContent("past-papers", slug);

  return (
    <>
      <JsonLd id="schema-breadcrumb-past-papers-exam" data={buildBreadcrumbSchema(data.breadcrumbs)} />
      {content.faqs?.length ? <FaqSchema id="schema-faq-past-papers-exam" faqs={content.faqs} /> : null}
      <ResourceHub data={data} content={content} parentLabel="All Past Papers" parentPath="/past-papers" />
    </>
  );
}
