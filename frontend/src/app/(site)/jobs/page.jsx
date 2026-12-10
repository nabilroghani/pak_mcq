import Link from "next/link";
import JobUpdates from "@/views/JobUpdates";
import { buildPageMetadata } from "@/seo/buildPageMetadata";

export const metadata = buildPageMetadata({
  title: "Latest Government Jobs in Pakistan",
  description:
    "Browse the latest government job announcements in Pakistan — FPSC, PPSC, KPPSC, NTS, OTS and provincial commission vacancies updated regularly.",
  path: "/jobs",
});

export default function Page() {
  return (
    <>
      <JobUpdates />
      <p className="max-w-6xl mx-auto px-4 pb-12 text-sm text-slate-600">
        Only have a 10th class certificate? Read our{" "}
        <Link href="/government-exams/matric-level-jobs" className="font-bold text-[#1565C0] hover:underline">
          matric level government jobs guide
        </Link>{" "}
        for the posts open to you and how to prepare for the test.
      </p>
    </>
  );
}
