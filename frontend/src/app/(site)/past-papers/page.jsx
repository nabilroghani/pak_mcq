import BreadcrumbSchema from "@/seo/BreadcrumbSchema";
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
      <PastPapersHub />
    </>
  );
}
