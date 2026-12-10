/**
 * Single source of truth for /government-exams/matric-level-jobs
 * (visible content, FAQ JSON-LD and the PDF download).
 *
 * Inline links: [anchor](/path). Bold: **text**.
 * FACT SAFETY: no post names for a year, vacancies, pay scales, ages, fees, dates or marks.
 * Every factual statement is listed in MANUAL_TODO.md.
 */

export const matricGuideMeta = {
  path: "/government-exams/matric-level-jobs",
  h1: "Matric Level Government Jobs in Pakistan: 10th Class Exams and Preparation",
  // Layout template appends " | PakLearners".
  title: "Matric Level Govt Jobs: 10th Class Exam Prep",
  description:
    "Matric level government jobs in Pakistan: common posts, which bodies hold 10th level PSC and testing service exams, test subjects and a 6-step prep plan.",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  dateModifiedLabel: "10 December 2026",
  pdfPath: "/downloads/matric-level-government-jobs-guide.pdf",
};

export const matricGuideIntro = [
  "Got your matric certificate and want a government job? You are not short of options. Many departments hire candidates with a 10th class qualification, and most of them select through a written test. Below you will find the kinds of posts on offer, who runs these tests, what they ask, and a simple plan to prepare.",
];

export const matricGuideSections = [
  {
    id: "what-are-matric-jobs",
    title: "What are matric-level government jobs?",
    blocks: [
      {
        type: "p",
        text: "These are government posts where the minimum qualification is matric (SSC, 10th class). In most departments they sit in the lower pay grades, usually somewhere around BPS-1 to BPS-5 or BPS-6. Our [BPS pay scale explainer](/blog/bps-pay-scale-2026-pakistan-explained) shows how these grades fit into the wider system.",
      },
      {
        type: "p",
        text: "There is no single rule, though. The same job title can carry a different grade, or ask for a different qualification, in two departments. Some posts also want a typing speed, a driving licence or a trade certificate on top of matric. The grade and qualification always come from the department and its advertisement, not from a general list.",
      },
    ],
  },
  {
    id: "common-posts",
    title: "Common types of posts",
    blocks: [
      { type: "p", text: "Matric-level recruitment usually falls into a few broad groups:" },
      {
        type: "ul",
        items: [
          "**Clerical and office support:** junior clerk and record-keeping type posts, often with a typing requirement.",
          "**Support staff:** office attendants, messengers and similar posts in offices, schools and hospitals.",
          "**Drivers:** posts that need a valid licence and sometimes a driving test.",
          "**Security and police constable-type posts:** these add physical tests and measurements to the written test.",
          "**Technical helpers:** assistant posts in workshops, labs, electricity, plumbing and similar trades.",
          "**Field and similar posts:** other department-specific jobs that accept matric as the minimum.",
        ],
      },
      {
        type: "p",
        text: "**The exact posts, grades and age limits change with every advertisement, so always read the official ad.**",
      },
    ],
  },
  {
    id: "who-conducts",
    title: "Who conducts these tests?",
    blocks: [
      {
        type: "p",
        text: "There is no single body for matric posts. Matric-level recruitment is often done through testing services or by the departments themselves, and the commission or agency changes with the province and the post. You may see ads from any of these:",
      },
      {
        type: "ul",
        items: [
          "[PPSC exam guide](/government-exams/ppsc): Punjab Public Service Commission.",
          "[KPPSC exam guide](/government-exams/kppsc): Khyber Pakhtunkhwa Public Service Commission.",
          "[FPSC exam guide](/government-exams/fpsc): Federal Public Service Commission.",
          "[SPSC exam guide](/government-exams/spsc): Sindh Public Service Commission.",
          "[BPSC exam guide](/government-exams/bpsc): Balochistan Public Service Commission.",
          "[AJKPSC exam guide](/government-exams/ajkpsc): Azad Jammu and Kashmir Public Service Commission.",
          "[NTS test guide](/government-exams/nts): National Testing Service.",
          "[ETEA test guide](/government-exams/etea): Educational Testing and Evaluation Agency, KP.",
          "[OTS test guide](/government-exams/ots): Open Testing Service.",
          "Departmental testing: some departments hold their own tests or hire another testing service.",
        ],
      },
      {
        type: "p",
        text: "The ad tells you who is running the test. That name decides where you apply, which past papers to study and where results appear.",
      },
    ],
  },
  {
    id: "test-subjects",
    title: "What do the written tests usually cover?",
    blocks: [
      {
        type: "p",
        text: "Most matric-level tests are MCQ-based and stay close to school-level knowledge. Common subjects are:",
      },
      {
        type: "ul",
        items: [
          "English: basic grammar, vocabulary, spellings and simple sentences",
          "Urdu: grammar, meanings and correct usage",
          "General knowledge",
          "Pakistan Studies",
          "Islamiat",
          "Basic maths: percentages, ratios, simple arithmetic",
          "Basic computer knowledge",
          "Current affairs",
        ],
      },
      {
        type: "p",
        text: "Not every test has all of these, and some posts add a job-related part. The ad or the testing service's syllabus tells you exactly what to expect.",
      },
    ],
  },
  {
    id: "how-to-prepare",
    title: "How to prepare for a matric-level test",
    blocks: [
      { type: "h3", text: "Step 1: Read the advertisement twice" },
      {
        type: "p",
        text: "Check the qualification, age limit, domicile, last date, fee and documents. Students lose more chances here than in the test itself.",
      },
      { type: "h3", text: "Step 2: Write down the syllabus" },
      {
        type: "p",
        text: "List every subject the ad or testing service mentions. Stick it above your desk. Study only what is on that list.",
      },
      { type: "h3", text: "Step 3: Fix basic English and Urdu first" },
      {
        type: "p",
        text: "Grammar and vocabulary questions are quick marks if your basics are right. Spend the first two weeks here, with our [English MCQs](/category/english) and [Urdu MCQs](/category/urdu-mcqs).",
      },
      { type: "h3", text: "Step 4: Do GK and Pakistan Studies MCQs daily" },
      {
        type: "p",
        text: "Thirty to forty questions a day is a good start. Use our [general knowledge MCQs](/category/general-knowledge) and [Pakistan Studies MCQs](/category/pak-study), and keep a notebook of the ones you get wrong.",
      },
      { type: "h3", text: "Step 5: Solve past papers" },
      {
        type: "p",
        text: "[Past papers](/past-papers) show how the testing body frames its questions. Pick papers from the same commission or service that is running your test.",
      },
      { type: "h3", text: "Step 6: Take timed tests" },
      {
        type: "p",
        text: "In the last two or three weeks, sit [timed online tests](/online-tests). Speed matters in MCQ tests, and you only build it by practising against the clock.",
      },
    ],
  },
  {
    id: "common-mistakes",
    title: "Common mistakes",
    blocks: [
      {
        type: "ul",
        items: [
          "**Applying without checking eligibility.** The application goes in, the fee is paid, and the candidate is rejected for age or domicile. Read the ad first.",
          "**Missing the last date.** Many students wait for the final day, then the website is slow or a document is missing. Apply a few days early.",
          "**Preparing only one subject.** Plenty of students study only GK and lose easy marks in English, Urdu and maths.",
          "**Skipping past papers.** Without them you do not know the question style or level, and the real paper feels strange on test day.",
        ],
      },
    ],
  },
  {
    id: "practice",
    title: "Practice on PakLearners",
    blocks: [
      { type: "p", text: "Everything here is free. Start with the subjects your ad lists:" },
      {
        type: "ul",
        items: [
          "[General knowledge MCQs](/category/general-knowledge)",
          "[Pakistan Studies MCQs](/category/pak-study)",
          "[Islamic Studies MCQs](/category/islamic-studies)",
          "[English grammar and vocabulary MCQs](/category/english)",
          "[Urdu MCQs](/category/urdu-mcqs)",
          "[Computer basics MCQs](/category/computer-science)",
          "[Basic maths MCQs](/category/math)",
          "[All MCQ sections](/mcqs)",
          "[Past papers by commission](/past-papers)",
          "[Free timed online tests](/online-tests)",
          "[Latest government job ads](/jobs)",
          "[All government exam guides](/government-exams)",
        ],
      },
    ],
  },
];

/** Visible FAQ. FAQPage JSON-LD uses this exact array. */
export const matricGuideFaqs = [
  {
    q: "Can I apply for a government job with only matric?",
    a: "Yes. Many federal, provincial and departmental posts accept matric as the minimum qualification, especially in lower grades. What decides it is the advertisement for that particular post. Some matric posts also ask for a typing certificate, a driving licence or a trade course, so check those extra requirements before you pay any fee.",
  },
  {
    q: "Which departments hire matric candidates?",
    a: "Matric posts show up across many offices: education, health, police, revenue, local government, courts and federal ministries, among others. Which department is hiring changes all the time. Instead of waiting for one department, watch the job ads regularly and apply wherever the post, grade and location suit you.",
  },
  {
    q: "Is there an interview after the written test?",
    a: "It depends on the post and the body running the recruitment. Some posts have an interview after the written test, some add a physical or skill test, and some go straight to a merit list. The ad or the testing service's notice explains the selection steps. Prepare for the written test first, because that usually decides who moves ahead.",
  },
  {
    q: "How do I find the latest matric-level job ads?",
    a: "Check the official websites of the commissions and testing services that cover your province, and read government ads in major newspapers. Our jobs page also lists adverts as they are added. Always confirm the details on the official source before applying, and be careful with pages asking for money to guarantee a job.",
  },
  {
    q: "How many months should I prepare?",
    a: "Two to three months of steady daily study is enough for most matric-level tests if you are regular. Give the first month to English, Urdu and basics, the second to GK and Pakistan Studies MCQs, and the last few weeks to past papers and timed tests. Start earlier if your school basics feel weak.",
  },
];

export const matricGuideDisclaimer =
  "PakLearners is a study aid, not an official website of any commission, testing service or department. Posts, grades, eligibility, age limits, fees and dates change with each advertisement. Always check the latest ad on the relevant official website before you apply.";
