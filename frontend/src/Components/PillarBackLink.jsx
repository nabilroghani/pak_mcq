import Link from "next/link";

/**
 * In-body link from an exam (spoke) page back to the /government-exams pillar.
 * `lead` is the sentence before the link; the anchor stays descriptive.
 */
export default function PillarBackLink({
  lead = "Not sure this is the right exam for you?",
  anchor = "all government exams in Pakistan",
  tail = "side by side, with who conducts each one and where the jobs are.",
  className = "",
}) {
  return (
    <p
      className={`rounded-2xl border border-blue-100 bg-blue-50/60 px-5 py-4 text-sm md:text-[15px] text-slate-700 leading-relaxed ${className}`}
    >
      {lead} Compare{" "}
      <Link href="/government-exams" className="font-bold text-[#1565C0] hover:underline">
        {anchor}
      </Link>{" "}
      {tail}
    </p>
  );
}
