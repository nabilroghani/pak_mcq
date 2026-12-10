import About from "@/views/About";
import PageHero from "@/Components/PageHero";
import { Card, LinkGrid } from "@/Components/ResourceHub";
import { buildPageMetadata } from "@/seo/buildPageMetadata";
import { getSubjectBanks } from "@/lib/mcqData";

export const revalidate = 3600;

export const metadata = buildPageMetadata({
  title: "About PakLearners – Exam Prep Platform",
  description:
    "Learn about PakLearners — Pakistan's platform for government exam preparation with MCQs, past papers, online tests and study resources for FPSC, PPSC, KPPSC and NTS.",
  path: "/about",
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

export default async function Page() {
  const banks = (await getSubjectBanks()) || [];
  const total = banks.reduce((sum, b) => sum + (b.count || 0), 0);
  const bankItems = banks
    .filter((b) => b.count > 0)
    .map((b) => ({ name: b.name, path: b.path, note: `${b.count.toLocaleString("en-US")} questions` }));

  return (
    <div className="min-h-screen bg-white">
      <PageHero id="about" breadcrumbs={breadcrumbs} eyebrow="PakLearners" title="About PakLearners">
        <p>
          PakLearners is a free exam-preparation website for Pakistani students and job candidates: subject MCQs with
          answers, exam-wise guides, past papers, online tests, current affairs and job updates in one place.
        </p>
      </PageHero>
      <About>
        <div className="mt-12 space-y-6">
          <Card id="what-you-get" title="What you will find on PakLearners">
            {total > 0 && (
              <p className="text-sm text-slate-600 mb-4">
                {total.toLocaleString("en-US")} published MCQs with answers across our main subject banks:
              </p>
            )}
            {bankItems.length > 0 && <LinkGrid items={bankItems} />}
            <div className="mt-4">
              <LinkGrid
                items={[
                  { name: "Government exam guides", path: "/government-exams" },
                  { name: "Past papers", path: "/past-papers" },
                  { name: "Online tests", path: "/online-tests" },
                  { name: "Latest jobs", path: "/jobs" },
                ]}
              />
            </div>
          </Card>
          <Card id="trust" title="How we work">
            <LinkGrid
              items={[
                { name: "Editorial policy", path: "/editorial-policy", note: "How questions and guides are prepared" },
                { name: "Disclaimer", path: "/disclaimer", note: "Always verify on official websites" },
                { name: "Contact us", path: "/contact", note: "Report a wrong answer or suggest a topic" },
                { name: "Submit MCQs", path: "/submit", note: "Contribute questions" },
              ]}
            />
          </Card>
        </div>
      </About>
    </div>
  );
}
