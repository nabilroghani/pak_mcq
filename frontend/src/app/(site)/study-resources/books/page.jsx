import EBook from "@/views/EBook";
import JsonLd from "@/seo/JsonLd";
import { Card, LinkGrid } from "@/Components/ResourceHub";
import { buildBreadcrumbSchema } from "@/seo/buildBreadcrumbSchema";
import { buildPageMetadata } from "@/seo/buildPageMetadata";
import { getBooks } from "@/lib/mcqData";

export const revalidate = 3600;

export const metadata = buildPageMetadata({
  title: "Free Books & Study PDFs for Govt Exams",
  description:
    "Download free books and study PDFs for FPSC, PPSC, KPPSC, CSS, PMS and NTS exam preparation, plus free PakLearners study guides.",
  path: "/study-resources/books",
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Study Resources", path: "/study-resources" },
  { name: "Books & PDFs", path: "/study-resources/books" },
];

/** PDF guides published in /public/downloads, each linked to the page that explains it. */
const GUIDES = [
  { name: "CSS Exam in Pakistan – PDF guide", path: "/downloads/css-exam-in-pakistan-guide.pdf", page: "/government-exams/css" },
  { name: "FPSC MCQs Practice Guide – PDF", path: "/downloads/fpsc-mcqs-practice-guide.pdf", page: "/mcqs/fpsc" },
  { name: "Daily Current Affairs Study Plan – PDF", path: "/downloads/daily-current-affairs-study-plan.pdf", page: "/current-affairs/daily" },
  { name: "PMS Exam in Pakistan – PDF guide", path: "/downloads/pms-exam-pakistan-guide.pdf", page: "/government-exams/pms" },
];

export default async function Page() {
  const books = await getBooks();
  return (
    <>
      <JsonLd id="schema-breadcrumb-books" data={buildBreadcrumbSchema(breadcrumbs)} />
      <EBook initialBooks={books ?? undefined}>
        <div className="mt-12 space-y-6">
          <Card id="pakLearners-guides" title="Free PakLearners PDF guides">
            <ul className="space-y-3">
              {GUIDES.map((g) => (
                <li key={g.path} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 border border-slate-100 px-4 py-3">
                  <a href={g.path} download className="text-sm font-bold text-slate-800 hover:text-[#1565C0]">
                    {g.name}
                  </a>
                  <a href={g.page} className="text-xs font-bold text-[#1565C0] hover:underline">
                    Read the online guide
                  </a>
                </li>
              ))}
            </ul>
          </Card>
          <Card id="more-resources" title="More study resources">
            <LinkGrid
              items={[
                { name: "Syllabus", path: "/study-resources/syllabus" },
                { name: "Study notes", path: "/study-resources/study-notes" },
                { name: "Preparation guides", path: "/study-resources/preparation-guides" },
                { name: "Past papers", path: "/past-papers" },
              ]}
            />
          </Card>
        </div>
      </EBook>
    </>
  );
}
