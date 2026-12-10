import BreadcrumbSchema from "@/seo/BreadcrumbSchema";
import FaqSchema from "@/seo/FaqSchema";
import { getSectionContent } from "@/data/hubContent";
import { StudyResourcesHub } from "@/views/HubPages";
import { buildPageMetadata } from "@/seo/buildPageMetadata";
import { siteSections } from "@/data/siteStructure";

const section = siteSections["study-resources"];

export const metadata = buildPageMetadata({
  title: section.headline,
  description: section.description,
  path: "/study-resources",
});

export default function Page() {
  return (
    <>
      <BreadcrumbSchema id="study-resources" trail={[{ name: "Study Resources", path: "/study-resources" }]} />
      <FaqSchema id="schema-faq-section-study-resources" faqs={getSectionContent("study-resources").faqs} />
      <StudyResourcesHub />
    </>
  );
}
