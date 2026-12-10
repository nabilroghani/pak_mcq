import JsonLd from "@/seo/JsonLd";
import { absoluteUrl, siteConfig } from "@/data/siteConfig";

/** WebSite schema with the on-site search used by the header. */
export default function WebsiteSchema() {
  const siteUrl = siteConfig.url.replace(/\/$/, "");

  return (
    <JsonLd
      id="schema-website"
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        name: siteConfig.name,
        url: siteUrl,
        description: siteConfig.description,
        publisher: { "@id": absoluteUrl("/#organization") },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteUrl}/category/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      }}
    />
  );
}
