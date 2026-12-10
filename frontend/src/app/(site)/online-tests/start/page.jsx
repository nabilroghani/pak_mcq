import Quiz from "@/views/Quiz";
import PageHero from "@/Components/PageHero";
import { Card, LinkGrid } from "@/Components/ResourceHub";
import { buildPageMetadata } from "@/seo/buildPageMetadata";
import { getLatestQuiz, getSubjectBanks } from "@/lib/mcqData";
import { AVAILABLE_TESTS } from "@/lib/hubData";

export const revalidate = 3600;

export const metadata = buildPageMetadata({
  title: "Free Online Test – Quiz of the Day",
  description:
    "Attempt a free timed online practice test on PakLearners to improve speed and accuracy for FPSC, PPSC, KPPSC and NTS competitive exams.",
  path: "/online-tests/start",
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Online Tests", path: "/online-tests" },
  { name: "Quiz of the Day", path: "/online-tests/start" },
];

export default async function Page() {
  const [quiz, banks] = await Promise.all([getLatestQuiz(), getSubjectBanks()]);
  const bankItems = (banks || [])
    .filter((b) => b.count > 0)
    .map((b) => ({ name: b.name, path: b.path, note: `${b.count.toLocaleString("en-US")} questions` }));
  const otherTests = AVAILABLE_TESTS.filter((t) => t.path !== "/online-tests/start");

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <PageHero id="quiz" breadcrumbs={breadcrumbs} eyebrow="PakLearners · Online Tests" title="Free Online Test: Quiz of the Day">
        <p>
          A short timed quiz of mixed MCQs. Each question gets 30 seconds; pick an option for every question and
          submit to see your score and the correct answers.
        </p>
        <p>
          When no quiz is live, use the exam-wise online tests and subject MCQ banks below — they are always available.
        </p>
      </PageHero>

      <div className="max-w-7xl mx-auto mt-6">
        <Quiz initialQuiz={quiz} />
      </div>

      <div className="max-w-5xl mx-auto px-4 mt-8 space-y-6">
        <Card id="more-tests" title="More online tests">
          <LinkGrid items={otherTests} />
        </Card>
        {bankItems.length > 0 && (
          <Card id="subject-banks" title="Practise by subject">
            <LinkGrid items={bankItems} />
          </Card>
        )}
      </div>
    </div>
  );
}
