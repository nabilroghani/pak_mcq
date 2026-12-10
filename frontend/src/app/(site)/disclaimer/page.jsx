import BreadcrumbSchema from "@/seo/BreadcrumbSchema";
import { Disclaimer } from "@/views/PolicyPages";
import { buildPageMetadata } from "@/seo/buildPageMetadata";

export const metadata = buildPageMetadata({
  title: "Disclaimer – Use of MCQs & Exam Content",
  description:
    "PakLearners disclaimer — important information about the use of MCQs, past papers and exam preparation content on this website.",
  path: "/disclaimer",
});

export default function Page() {
  return (
    <>
      <BreadcrumbSchema id="disclaimer" trail={[{ name: "Disclaimer", path: "/disclaimer" }]} />
      <Disclaimer />
    </>
  );
}
