import { notFound } from "next/navigation";
import McqPillar from "@/views/McqPillar";
import ResourceHub from "@/Components/ResourceHub";
import FaqSchema from "@/seo/FaqSchema";
import JsonLd from "@/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/seo/buildBreadcrumbSchema";
import { buildExamPillarMetadata } from "@/seo/buildPageMetadata";
import { mcqExamPillars } from "@/data/siteStructure";
import { modMcqsFaqs } from "@/data/modMcqsFaqs";
import { getExamHubData } from "@/lib/hubData";
import { getHubContent, hubSeoTitles } from "@/data/hubContent";

export const revalidate = 3600;
export const dynamicParams = false;

/** Exams with their own full, hand-written MCQ pages. */
const CUSTOM = new Set(["kppsc", "ajkpsc", "mod"]);

export function generateStaticParams() {
  // /mcqs/fpsc has its own static route (app/(site)/mcqs/fpsc/page.jsx).
  return Object.keys(mcqExamPillars)
    .filter((examSlug) => examSlug !== "fpsc")
    .map((examSlug) => ({ examSlug }));
}

export async function generateMetadata({ params }) {
  const { examSlug } = await params;
  const exam = mcqExamPillars[examSlug?.toLowerCase()];
  if (!exam) return {};
  return buildExamPillarMetadata(exam, "/mcqs", "MCQs – Practice", hubSeoTitles[`mcqs/${exam.slug}`]);
}

export default async function Page({ params }) {
  const { examSlug } = await params;
  const slug = examSlug?.toLowerCase();

  if (CUSTOM.has(slug)) {
    return (
      <>
        {slug === "mod" && <FaqSchema id="schema-faq-mod-mcqs" faqs={modMcqsFaqs} />}
        <JsonLd
          id="schema-breadcrumb-mcqs-exam"
          data={buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "MCQs", path: "/mcqs" },
            { name: `${mcqExamPillars[slug].name} MCQs`, path: `/mcqs/${slug}` },
          ])}
        />
        <McqPillar />
      </>
    );
  }

  const data = await getExamHubData("mcqs", slug);
  if (!data) notFound();
  const content = getHubContent("mcqs", slug);

  return (
    <>
      <JsonLd id="schema-breadcrumb-mcqs-exam" data={buildBreadcrumbSchema(data.breadcrumbs)} />
      {content.faqs?.length ? <FaqSchema id="schema-faq-mcqs-exam" faqs={content.faqs} /> : null}
      <ResourceHub data={data} content={content} parentLabel="All MCQs" parentPath="/mcqs" />
    </>
  );
}
