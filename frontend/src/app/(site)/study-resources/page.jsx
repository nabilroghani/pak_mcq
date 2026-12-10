import StudyResourcePage, { studyResourceMetadata } from "@/Components/StudyResourcePage";

export const revalidate = 3600;

export function generateMetadata({ searchParams }) {
  return studyResourceMetadata("hub", searchParams);
}

export default function Page({ searchParams }) {
  return <StudyResourcePage slug="hub" searchParams={searchParams} />;
}
