import Link from "next/link";
import { FaArrowRight, FaChevronDown } from "react-icons/fa";
import Breadcrumbs from "@/Components/Breadcrumbs";
import { formatDisplayDate } from "@/Components/HomeLatestUpdates";
import { siteSections } from "@/data/siteStructure";
import { blogPostList } from "@/data/blogPosts";
import {
  geMeta,
  geIntro,
  geToc,
  geHowItWorks,
  geListIntro,
  geExamRows,
  geListNote,
  geSituations,
  geWhatChanges,
  geToolsIntro,
  geTools,
  geStudyResources,
  geBeforeYouApply,
  geFaqs,
} from "@/data/governmentExamsPillar";

/** Renders **bold** and [label](/path) inside content strings. */
function RichText({ text }) {
  const parts = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) {
      parts.push(
        <strong key={m.index} className="text-slate-900">
          {m[1]}
        </strong>
      );
    } else {
      parts.push(
        <Link key={m.index} href={m[3]} className="font-bold text-[#1565C0] hover:underline">
          {m[2]}
        </Link>
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

const card = "bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm scroll-mt-24";
const h2 = "text-xl md:text-2xl font-black text-slate-900 mb-4";
const prose = "space-y-4 text-sm md:text-[15px] text-slate-600 leading-relaxed";

/** Server-rendered /government-exams pillar. `jobs` = newest job adverts (already sorted). */
export default function GovernmentExamsPillar({ jobs = [] }) {
  const section = siteSections["government-exams"];
  const posts = blogPostList.slice(0, 5);

  return (
    <div className="bg-slate-50 text-slate-800">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#0d47a1] via-[#1565C0] to-slate-900 px-4 md:px-6 py-12 md:py-16 text-white relative overflow-hidden rounded-b-[2rem]">
        <div className="absolute top-0 right-0 w-72 h-72 bg-sky-400/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="relative z-10 max-w-5xl mx-auto">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Government Exams" }]} variant="light" />
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-300 mb-3">
            Pak Learners · Government Exams
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-3 leading-tight max-w-4xl">
            {geMeta.h1}
          </h1>
          <p className="text-sky-200/90 text-xs md:text-sm font-semibold mb-4">
            Last updated: <time dateTime={geMeta.dateModified}>{geMeta.dateModifiedLabel}</time>
          </p>
          <div className="max-w-3xl space-y-3 text-blue-100/90 text-sm md:text-base leading-relaxed mb-6">
            {geIntro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#complete-list"
              className="inline-flex items-center gap-2 bg-white text-[#1565C0] text-sm font-bold px-5 py-3 rounded-xl hover:bg-blue-50"
            >
              Compare all exams <FaArrowRight size={11} aria-hidden="true" />
            </a>
            <a
              href="#which-exam"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white text-sm font-bold px-5 py-3 rounded-xl hover:bg-white/20"
            >
              Which exam is right for me?
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-6 -mt-8 pb-16 space-y-10">
        {/* Explore cards + table of contents */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-5 sm:p-8">
          <h2 className="text-xs font-black uppercase tracking-[0.15em] text-slate-400 mb-4">Explore Government Exams</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {section.links.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className="group flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 transition-all border bg-slate-50 border-slate-100 text-slate-800 hover:border-blue-200 hover:bg-blue-50/60"
              >
                <div>
                  <span className="block text-sm font-bold">{link.name}</span>
                  {link.note && <span className="block text-[11px] mt-0.5 text-slate-400">{link.note}</span>}
                </div>
                <FaArrowRight
                  size={11}
                  aria-hidden="true"
                  className="text-slate-300 group-hover:text-[#1565C0] group-hover:translate-x-0.5 transition-all"
                />
              </Link>
            ))}
          </div>
          <nav aria-label="On this page" className="mt-6 border-t border-slate-100 pt-5">
            <p className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 mb-3">On this page</p>
            <ol className="flex flex-wrap gap-2">
              {geToc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-block rounded-full border border-blue-100 bg-blue-50/60 px-3 py-1.5 text-xs font-bold text-[#1565C0] hover:bg-blue-100"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <section id="how-recruitment-works" className={card}>
          <h2 className={h2}>How government recruitment works in Pakistan</h2>
          <div className={prose}>
            {geHowItWorks.map((p) => (
              <p key={p}>
                <RichText text={p} />
              </p>
            ))}
          </div>
          <div
            className="mt-6 grid sm:grid-cols-3 gap-3"
            role="img"
            aria-label="Types of government exam bodies in Pakistan: federal, provincial and testing services"
          >
            {[
              { title: "Federal", items: "FPSC · CSS · MOD" },
              { title: "Provincial", items: "PPSC · KPPSC · SPSC · BPSC · AJKPSC · PMS" },
              { title: "Testing services", items: "NTS · OTS · ETEA" },
            ].map((col) => (
              <div
                key={col.title}
                className="rounded-xl border border-blue-100 bg-gradient-to-b from-blue-50 to-white px-4 py-3 text-center"
              >
                <p className="text-[10px] font-black uppercase tracking-wider text-[#1565C0] mb-1">{col.title}</p>
                <p className="text-xs font-semibold text-slate-700 leading-relaxed">{col.items}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="complete-list" className={card}>
          <h2 className={h2}>Complete list of government exams in Pakistan</h2>
          <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed mb-5">{geListIntro}</p>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[760px] text-left text-sm border-collapse">
              <caption className="sr-only">Government exams in Pakistan compared by exam body, level, entry and jobs</caption>
              <thead>
                <tr className="bg-[#1565C0] text-white">
                  <th scope="col" className="px-3 py-3 font-bold">Exam</th>
                  <th scope="col" className="px-3 py-3 font-bold">Exam body</th>
                  <th scope="col" className="px-3 py-3 font-bold">Level</th>
                  <th scope="col" className="px-3 py-3 font-bold">Typical entry point</th>
                  <th scope="col" className="px-3 py-3 font-bold">Where the jobs are</th>
                </tr>
              </thead>
              <tbody>
                {geExamRows.map((row) => (
                  <tr key={row.name} className="border-t border-slate-100 even:bg-slate-50/70 align-top">
                    <th scope="row" className="px-3 py-3">
                      <Link href={row.path} className="font-black text-[#1565C0] hover:underline">
                        {row.name}
                      </Link>
                    </th>
                    <td className="px-3 py-3 text-slate-700">{row.body}</td>
                    <td className="px-3 py-3 text-slate-600">{row.level}</td>
                    <td className="px-3 py-3 text-slate-600">{row.entry}</td>
                    <td className="px-3 py-3 text-slate-600">{row.jobs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs md:text-sm text-slate-500 leading-relaxed">{geListNote}</p>
        </section>

        <section id="which-exam" className={card}>
          <h2 className={h2}>Which exam is right for you?</h2>
          <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed mb-5">
            Find the line that sounds like you. Start there, and ignore the rest for now.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {geSituations.map((s) => (
              <article key={s.title} className="rounded-xl border border-slate-100 bg-slate-50/70 p-5">
                <h3 className="text-base font-black text-slate-900 mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  <RichText text={s.text} />
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="what-changes" className={card}>
          <h2 className={h2}>What changes from one exam to another</h2>
          <div className={prose}>
            {geWhatChanges.map((p) => (
              <p key={p}>
                <RichText text={p} />
              </p>
            ))}
          </div>
        </section>

        <section id="preparation-tools" className={card}>
          <h2 className={h2}>Preparation tools for every exam</h2>
          <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed mb-5">{geToolsIntro}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {geTools.map((tool) => (
              <Link
                key={tool.path}
                href={tool.path}
                className="group rounded-xl border border-slate-100 bg-slate-50 p-4 hover:border-blue-200 hover:bg-blue-50/60 transition-colors"
              >
                <span className="flex items-center justify-between gap-2 text-sm font-black text-slate-900 group-hover:text-[#1565C0]">
                  {tool.title}
                  <FaArrowRight size={10} aria-hidden="true" className="text-slate-300 group-hover:text-[#1565C0]" />
                </span>
                <span className="block text-xs text-slate-500 mt-1 leading-relaxed">{tool.text}</span>
              </Link>
            ))}
          </div>
          <p className="mt-5 text-sm text-slate-600 leading-relaxed">
            Inside study resources you will find{" "}
            {geStudyResources.map((r, i) => (
              <span key={r.path}>
                <Link href={r.path} className="font-bold text-[#1565C0] hover:underline">
                  {r.label}
                </Link>
                {i < geStudyResources.length - 2 ? ", " : i === geStudyResources.length - 2 ? " and " : "."}
              </span>
            ))}{" "}
            For longer reads on specific exams, browse the{" "}
            <Link href="/blog" className="font-bold text-[#1565C0] hover:underline">
              PakLearners exam preparation blog
            </Link>
            .
          </p>
        </section>

        <section id="latest-updates" className={card}>
          <h2 className={h2}>Latest updates</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-black text-slate-900 mb-3">Newest job advertisements</h3>
              {jobs.length > 0 ? (
                <ul className="space-y-3">
                  {jobs.map((job) => {
                    const posted = formatDisplayDate(job.createdAt);
                    const deadline = formatDisplayDate(job.deadline);
                    return (
                      <li key={job.id} className="border-b border-slate-100 last:border-0 pb-3 last:pb-0">
                        <Link href="/jobs" className="font-bold text-sm text-[#1565C0] hover:underline">
                          {job.title}
                        </Link>
                        <p className="text-xs text-slate-500 mt-1">
                          {job.organization ? `${job.organization} · ` : null}
                          {posted ? <time dateTime={String(job.createdAt).slice(0, 10)}>Posted {posted}</time> : null}
                          {posted && deadline ? " · " : null}
                          {deadline ? <time dateTime={String(job.deadline).slice(0, 10)}>Deadline {deadline}</time> : null}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-sm text-slate-600 leading-relaxed">No job advertisements are listed right now.</p>
              )}
              <p className="mt-4 text-sm">
                <Link href="/jobs" className="font-bold text-[#1565C0] hover:underline">
                  See all government job updates
                </Link>
              </p>
            </div>
            <div>
              <h3 className="font-black text-slate-900 mb-3">Newest exam guides and news</h3>
              <ul className="space-y-3">
                {posts.map((post) => (
                  <li key={post.slug} className="border-b border-slate-100 last:border-0 pb-3 last:pb-0">
                    <Link href={`/blog/${post.slug}`} className="font-bold text-sm text-[#1565C0] hover:underline">
                      {post.title}
                    </Link>
                    <p className="text-xs text-slate-500 mt-1">
                      <time dateTime={post.datePublished}>{formatDisplayDate(post.datePublished)}</time>
                      {post.category ? ` · ${post.category}` : null}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm">
                <Link href="/current-affairs/daily" className="font-bold text-[#1565C0] hover:underline">
                  Daily current affairs MCQs
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section id="before-you-apply" className={card}>
          <h2 className={h2}>Before you apply: read the official advertisement</h2>
          <div className={prose}>
            {geBeforeYouApply.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-6 grid sm:grid-cols-3 gap-4 text-sm border-t border-slate-100 pt-5">
            <div>
              <dt className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Written by</dt>
              <dd className="font-bold text-slate-900">PakLearners Editorial Team</dd>
            </div>
            <div>
              <dt className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Last updated</dt>
              <dd className="font-bold text-slate-900">
                <time dateTime={geMeta.dateModified}>{geMeta.dateModifiedLabel}</time>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Found an error?</dt>
              <dd className="font-bold text-slate-900">
                <Link href="/contact" className="text-[#1565C0] hover:underline">
                  Tell us on the contact page
                </Link>
              </dd>
            </div>
          </dl>
        </section>

        <section id="faq" className={card}>
          <h2 className={h2}>Government exams FAQs</h2>
          <div className="space-y-2">
            {geFaqs.map((faq, i) => (
              <details
                key={faq.q}
                open={i === 0}
                className="group border border-slate-100 rounded-xl overflow-hidden open:border-[#1565C0] open:bg-blue-50/40"
              >
                <summary className="w-full flex items-center justify-between gap-4 text-left px-4 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <h3 className="text-sm font-bold text-slate-900">{faq.q}</h3>
                  <FaChevronDown
                    size={12}
                    aria-hidden="true"
                    className="text-slate-400 shrink-0 transition-transform group-open:rotate-180"
                  />
                </summary>
                <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <div className="rounded-2xl bg-gradient-to-r from-[#0d47a1] to-[#1565C0] text-white p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-xl font-black mb-2">Picked your exam?</h2>
            <p className="text-sm text-blue-100">Practise its MCQs, then time yourself on a full test.</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/mcqs" className="bg-white text-[#1565C0] font-bold text-sm px-5 py-3 rounded-xl hover:bg-blue-50">
              Practise exam MCQs
            </Link>
            <Link
              href="/online-tests"
              className="bg-white/10 border border-white/30 font-bold text-sm px-5 py-3 rounded-xl hover:bg-white/20"
            >
              Take a free online test
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
