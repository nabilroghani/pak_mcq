import BreadcrumbSchema from "@/seo/BreadcrumbSchema";
import FaqSchema from "@/seo/FaqSchema";
import { getSectionContent } from "@/data/hubContent";
import { OnlineTestsHub } from "@/views/HubPages";
import { buildPageMetadata } from "@/seo/buildPageMetadata";
import { siteSections } from "@/data/siteStructure";

const section = siteSections["online-tests"];

export const metadata = buildPageMetadata({
  title: section.headline,
  description: section.description,
  path: "/online-tests",
});

export default function Page() {
  return (
    <>
      <BreadcrumbSchema id="online-tests" trail={[{ name: "Online Tests", path: "/online-tests" }]} />
      <FaqSchema id="schema-faq-section-online-tests" faqs={getSectionContent("online-tests").faqs} />
      <OnlineTestsHub />
    </>
  );
}
