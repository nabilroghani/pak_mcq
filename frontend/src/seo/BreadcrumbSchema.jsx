import JsonLd from "@/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/seo/buildBreadcrumbSchema";

/** BreadcrumbList JSON-LD for a page path. `trail` = [{ name, path }], Home is prepended. */
export default function BreadcrumbSchema({ id, trail }) {
  return <JsonLd id={`schema-breadcrumb-${id}`} data={buildBreadcrumbSchema([{ name: "Home", path: "/" }, ...trail])} />;
}
