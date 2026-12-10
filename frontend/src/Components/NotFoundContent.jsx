import Link from "next/link";

const LINKS = [
  { name: "Government exams", path: "/government-exams" },
  { name: "Exam-wise MCQs", path: "/mcqs" },
  { name: "Past papers", path: "/past-papers" },
  { name: "Online tests", path: "/online-tests" },
  { name: "Current affairs", path: "/current-affairs" },
  { name: "Latest jobs", path: "/jobs" },
];

export default function NotFoundContent() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20 text-center">
      <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#1565C0] mb-3">Error 404</p>
      <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Page not found</h1>
      <p className="text-slate-600 mb-8">
        This page does not exist or has moved. Try one of the main sections below, or go back to the{" "}
        <Link href="/" className="font-bold text-[#1565C0] hover:underline">homepage</Link>.
      </p>
      <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
        {LINKS.map((l) => (
          <li key={l.path}>
            <Link
              href={l.path}
              className="block rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-800 hover:border-blue-300 hover:text-[#1565C0]"
            >
              {l.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
