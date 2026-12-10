import Home from "@/views/Home";
import { buildPageMetadata } from "@/seo/buildPageMetadata";
import { siteConfig } from "@/data/siteConfig";
import { homeFaqs } from "@/data/homeFaqs";
import { getHomepageData } from "@/lib/homepageData";
import FaqSchema from "@/seo/FaqSchema";
import WebsiteSchema from "@/seo/WebsiteSchema";

const canonical = (siteConfig.url || "https://paklearners.com").replace(/\/$/, "");

export const revalidate = 3600;

export const metadata = buildPageMetadata({
  title: "Government Jobs Prep – FPSC, PPSC MCQs",
  description: siteConfig.description,
  path: canonical,
});

export default async function HomePage() {
  const data = await getHomepageData();

  return (
    <>
      <FaqSchema id="schema-faq-home" faqs={homeFaqs} />
      <WebsiteSchema />
      <Home
        subCategories={data.subCategories}
        subjectTree={data.subjectTree}
        categoriesLabel={data.categoriesLabel}
        jobs={data.jobs}
        initialMcqs={data.initialMcqs}
        practiceSlug={data.practiceSlug}
        practiceTotal={data.practiceTotal}
      />
    </>
  );
}
