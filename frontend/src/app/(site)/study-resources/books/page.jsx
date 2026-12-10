import StudyResourcePage, { studyResourceMetadata } from "@/Components/StudyResourcePage";

export const revalidate = 3600;

export function generateMetadata({ searchParams }) {
  return studyResourceMetadata("books", searchParams);
}

/** Server-rendered (always has an h1 and the item list in raw HTML, even if the books API is down). */
export default function Page({ searchParams }) {
  return <StudyResourcePage slug="books" searchParams={searchParams} />;
}
