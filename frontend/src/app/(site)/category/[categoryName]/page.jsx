import { notFound } from "next/navigation";
import MCQS_cart from "@/Components/MCQS_cart";
import JsonLd from "@/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/seo/buildBreadcrumbSchema";
import { buildCategoryMetadata } from "@/seo/categoryMetadata";
import { getCategoryPageData } from "@/lib/categoryPage";

export const revalidate = 3600;

const SEARCH_SLUG = "search";

function pageFrom(searchParams) {
  const raw = searchParams?.page;
  if (raw === undefined) return 1;
  return /^\d+$/.test(String(raw)) ? Number(raw) : NaN;
}

export async function generateMetadata({ params, searchParams }) {
  const { categoryName } = await params;
  const sp = await searchParams;

  if (categoryName.toLowerCase() === SEARCH_SLUG) {
    return { title: "Search MCQs", robots: { index: false, follow: true } };
  }

  const data = await getCategoryPageData(categoryName, pageFrom(sp));
  if (!data || data.outOfRange) return { title: "Page not found", robots: { index: false, follow: true } };
  return buildCategoryMetadata(data);
}

export default async function Page({ params, searchParams }) {
  const { categoryName } = await params;
  const sp = await searchParams;

  // Header search posts to /category/search?q=… — a client-side search, kept out of the index.
  if (categoryName.toLowerCase() === SEARCH_SLUG) {
    return <MCQS_cart defaultSlug={SEARCH_SLUG} initialSubCats={[]} />;
  }

  const data = await getCategoryPageData(categoryName, pageFrom(sp));
  if (!data || data.outOfRange) notFound();

  return (
    <>
      <JsonLd id="schema-breadcrumb-category" data={buildBreadcrumbSchema(data.breadcrumbs)} />
      <MCQS_cart
        defaultSlug={data.slug}
        subjectTitle={data.name}
        intro={data.intro}
        breadcrumbs={data.breadcrumbs}
        initialSubCats={data.subCats}
        initialSubjects={data.subjectTree}
        initialMcqs={data.mcqs}
        pagination={{
          page: data.page,
          totalPages: data.totalPages,
          total: data.total,
          perPage: data.perPage,
          basePath: `/category/${data.slug}`,
        }}
        related={data.related}
      />
    </>
  );
}
