import Link from "next/link";
import JobUpdates from "@/views/JobUpdates";
import PageHero from "@/Components/PageHero";
import { Card, LinkGrid } from "@/Components/ResourceHub";
import { buildPageMetadata } from "@/seo/buildPageMetadata";
import { getJobs } from "@/lib/mcqData";
import { governmentExamPillars } from "@/data/siteStructure";
import { OFFICIAL_SITES } from "@/lib/hubData";

export const revalidate = 3600;

export const metadata = buildPageMetadata({
  title: "Latest Government Jobs in Pakistan",
  description:
    "Browse the latest government job announcements in Pakistan — FPSC, PPSC, KPPSC, NTS, OTS and provincial commission vacancies updated regularly.",
  path: "/jobs",
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Jobs", path: "/jobs" },
];

const COMMISSIONS = ["fpsc", "ppsc", "kppsc", "spsc", "bpsc", "ajkpsc", "nts", "ots", "etea"];

export default async function Page() {
  const jobs = await getJobs();
  const examLinks = COMMISSIONS.filter((s) => governmentExamPillars[s]).map((s) => ({
    name: `${governmentExamPillars[s].name || s.toUpperCase()} exam guide`,
    path: `/government-exams/${s}`,
  }));
  const officialLinks = COMMISSIONS.filter((s) => OFFICIAL_SITES[s]).map((s) => ({ slug: s, url: OFFICIAL_SITES[s] }));

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <PageHero id="jobs" breadcrumbs={breadcrumbs} eyebrow="PakLearners · Jobs" title="Latest Government Jobs in Pakistan">
        <p>
          Job adverts for federal and provincial government posts, collected from newspaper and commission
          announcements. Each listing shows the department, location and last date to apply, with the original
          advertisement image you can view or download.
        </p>
        <p>
          Always confirm the post, eligibility and closing date on the recruiting body&apos;s official website before
          you apply — then use our MCQs, past papers and online tests to prepare for the written test.
        </p>
      </PageHero>

      <div className="pt-8">
        <JobUpdates initialJobs={jobs ?? undefined} />
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-10 space-y-6">
        <Card id="prepare" title="Prepare for the test after you apply">
          <LinkGrid
            items={[
              { name: "Exam-wise MCQs", path: "/mcqs", note: "FPSC, PPSC, KPPSC, NTS and more" },
              { name: "Past papers", path: "/past-papers", note: "Previous papers by commission" },
              { name: "Online tests", path: "/online-tests", note: "Timed practice tests" },
              { name: "Current affairs", path: "/current-affairs", note: "Pakistan and world updates" },
              { name: "Matric level jobs guide", path: "/government-exams/matric-level-jobs", note: "Posts and tests for 10th class candidates" },
              { name: "KPPSC eligibility guide", path: "/government-exams/kppsc/eligibility", note: "Check qualification, age and domicile" },
              { name: "KPPSC preparation guide", path: "/government-exams/kppsc/preparation", note: "8-week study plan and subjects" },
            ]}
          />
        </Card>

        <Card id="by-commission" title="Jobs and exams by commission">
          <LinkGrid items={examLinks} />
        </Card>

        <Card id="official" title="Check vacancies on official websites">
          <p className="text-sm text-slate-600 mb-4">
            PakLearners is not a recruiting body. Apply only through the official portal named in the advertisement.
          </p>
          <ul className="flex flex-wrap gap-2">
            {officialLinks.map(({ slug, url }) => (
              <li key={slug}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#1565C0] hover:border-blue-300"
                >
                  {slug.toUpperCase()} official site
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 mt-4">
            Looking for results instead? See <Link href="/results" className="font-bold text-[#1565C0] hover:underline">exam results</Link>.
          </p>
        </Card>
      </div>
    </div>
  );
}
