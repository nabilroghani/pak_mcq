import BreadcrumbSchema from "@/seo/BreadcrumbSchema";
import FaqSchema from "@/seo/FaqSchema";
import { getSectionContent } from "@/data/hubContent";
import { CurrentAffairsHub } from "@/views/HubPages";
import { buildPageMetadata } from "@/seo/buildPageMetadata";
import { siteSections } from "@/data/siteStructure";

const section = siteSections["current-affairs"];

export const metadata = buildPageMetadata({
  title: section.headline,
  description: section.description,
  path: "/current-affairs",
});

export default function Page() {
  return (
    <>
      <BreadcrumbSchema id="current-affairs" trail={[{ name: "Current Affairs", path: "/current-affairs" }]} />
      <FaqSchema id="schema-faq-section-current-affairs" faqs={getSectionContent("current-affairs").faqs} />
      <CurrentAffairsHub />
    </>
  );
}
