import BreadcrumbSchema from "@/seo/BreadcrumbSchema";
import FaqSchema from "@/seo/FaqSchema";
import { getSectionContent } from "@/data/hubContent";
import { PastPapersHub } from "@/views/HubPages";
import { buildPageMetadata } from "@/seo/buildPageMetadata";
import { siteSections } from "@/data/siteStructure";

const section = siteSections["past-papers"];

export const metadata = buildPageMetadata({
  title: section.headline,
  description: section.description,
  path: "/past-papers",
});

export default function Page() {
  return (
    <>
      <BreadcrumbSchema id="past-papers" trail={[{ name: "Past Papers", path: "/past-papers" }]} />
      <FaqSchema id="schema-faq-section-past-papers" faqs={getSectionContent("past-papers").faqs} />
      <PastPapersHub />
    </>
  );
}
