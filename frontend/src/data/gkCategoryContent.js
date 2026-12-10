/**
 * Static text for /category/general-knowledge (the main GK hub).
 * MCQs, counts and dates come from the database at render time; nothing here states
 * an office-holder, date or statistic. Factual claims are listed in MANUAL_TODO.md.
 *
 * Inline links: [anchor](/path). Bold: **text**.
 */

export const gkPage = {
  path: "/category/general-knowledge",
  h1: "Pakistan General Knowledge MCQs for Government Jobs",
  // Layout template appends " | PakLearners" (page 1 total: 59 chars).
  title: "Pakistan GK MCQs: Free Practice for Govt Jobs",
  description: (total) =>
    `Pakistan general knowledge MCQs with answers: ${total.toLocaleString("en-US")} free questions on Pakistan, the world, organisations and science for govt job tests.`,
  pdfPath: "/downloads/pakistan-gk-mcqs-practice-set.pdf",
};

/** {count} is replaced with the live number of MCQs. */
export const gkIntro =
  "This page gives you {count} general knowledge MCQs with answers, 20 per page, for FPSC, PPSC, KPPSC, NTS and other recruitment tests. It helps anyone preparing for a government job in Pakistan, from matric-level posts to CSS screening. Read the questions with the key shown, then switch to quiz mode and test yourself.";

export const gkSections = [
  {
    id: "what-counts-as-gk",
    title: "What counts as GK in government tests",
    blocks: [
      {
        type: "p",
        text: "General knowledge in a government test is not one subject. It is a mix of small areas, and examiners pick a few questions from each:",
      },
      {
        type: "ul",
        items: [
          "**Pakistan:** geography, history, national symbols and institutions. This overlaps with [Pakistan Studies](/category/pak-study).",
          "**World geography:** countries, capitals, currencies, rivers, mountains and borders.",
          "**Organisations:** the UN and its agencies, regional bodies, and where they are based.",
          "**Awards and sports:** major prizes, tournaments and their governing bodies.",
          "**Important days:** national and international days.",
          "**Basic science:** inventions, discoveries and simple facts, close to [everyday science](/category/everyday-science).",
          "**Current events:** recent national and world news, covered in [daily current affairs](/current-affairs/daily).",
        ],
      },
      {
        type: "p",
        text: "You do not need to master every area. You need to cover each one well enough to collect the easy marks, then go deeper where your syllabus points.",
      },
    ],
  },
  {
    id: "how-to-study",
    title: "How to study GK without drowning in facts",
    blocks: [
      {
        type: "ul",
        items: [
          "**Pick one subtopic per day.** Monday capitals, Tuesday organisations. Random reading feels busy but leaves little behind.",
          "**Learn in groups.** Capitals of one region together, UN agencies together. Your memory holds patterns better than single facts.",
          "**Revise with MCQs the same day.** Read in the morning, test yourself on this page in the evening.",
          "**Keep a short note of wrong answers.** Five lines a day. Read that notebook every Sunday.",
          "**Ask whether a fact can change.** A river's length does not change. A minister does. Treat the two differently.",
          "**Do not cram random lists.** A list of 500 facts in one night is gone by the test date. Steady daily practice works better.",
        ],
      },
      {
        type: "p",
        text: "A realistic target: one subtopic a day, 30 to 50 MCQs on it, and ten minutes with your wrong-answer notebook. Keep that up for a month and GK stops feeling endless.",
      },
    ],
  },
  {
    id: "facts-that-change",
    title: "Facts that change",
    blocks: [
      {
        type: "p",
        text: "Some GK answers have a shelf life. Office-holders, ministers, heads of organisations, record holders and many statistics change over time. An MCQ that was correct when it was written can be wrong a year later.",
      },
      {
        type: "p",
        text: "So check the date of any MCQ that names a person in an office or gives a number that can move. Then confirm it from an official website or a trusted newspaper. For people in office, use our [current federal ministers MCQs](/category/current-federal-ministers) and [Pakistan current affairs MCQs](/category/pak-current-affairs) as a starting point, and still verify before the exam.",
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
          "**Memorising answers without understanding.** The same fact can be asked in a different way, and a memorised option does not help then.",
          "**Using outdated MCQs.** Old question banks still name people who left office years ago.",
          "**Skipping revision.** Facts you saw once are gone within weeks unless you see them again.",
          "**Practising only easy topics.** If capitals feel comfortable, spend more time on organisations and awards instead.",
        ],
      },
    ],
  },
  {
    id: "where-next",
    title: "Where to go next",
    blocks: [
      {
        type: "ul",
        items: [
          "[General Knowledge (1000) revision set](/category/general-knowledge-1000-mcqs) for the most repeated questions, once it is filled",
          "[Countries and capitals MCQs](/category/countries-and-capitals)",
          "[Pakistan Studies MCQs](/category/pak-study), [Islamic Studies MCQs](/category/islamic-studies) and [everyday science MCQs](/category/everyday-science)",
          "[Pakistan current affairs MCQs](/category/pak-current-affairs) and [daily current affairs](/current-affairs/daily)",
          "[MCQs by exam](/mcqs), including [FPSC MCQs](/mcqs/fpsc) and [KPPSC MCQs](/mcqs/kppsc)",
          "[Past papers](/past-papers) and timed [online tests](/online-tests)",
          "[CSS exam guide](/government-exams/css) and [matric level jobs guide](/government-exams/matric-level-jobs)",
        ],
      },
    ],
  },
];

/** Visible FAQ. FAQPage JSON-LD uses this exact array. */
export const gkFaqs = [
  {
    q: "Is GK important in government job tests?",
    a: "Yes. Most written tests for general posts include a general knowledge portion, and many screening tests lean on it heavily. The share differs by post and commission, so check your syllabus. Even a small GK portion is worth preparing, because these marks come quickly once the facts are revised.",
  },
  {
    q: "How many GK MCQs should I practise daily?",
    a: "Start with 30 to 50 a day and check every wrong answer. That is one or two pages here. Once your accuracy is steady, increase the number. Doing 200 quickly without reviewing mistakes teaches far less than 40 done carefully.",
  },
  {
    q: "How do I remember capitals and dates?",
    a: "Group them. Learn the capitals of one region in a sitting, and link dates to events you already know. Write the ones you miss on a small card and look at it for a minute each day. Repeating a few facts often works better than reading many facts once.",
  },
  {
    q: "Are these MCQs updated?",
    a: "The question bank is added to over time, and the page shows when the newest question was added. Individual questions are not re-checked every day, so treat anything about office-holders or figures with care and confirm it from an official or trusted source before your test.",
  },
  {
    q: "Which GK topics should I start with?",
    a: "Begin with Pakistan basics and world geography, because they come up in almost every paper and do not change often. Move to organisations, awards and important days next. Keep current events as a daily habit alongside, rather than a topic you finish once.",
  },
];

export const gkDisclaimer =
  "PakLearners is a study aid, not an official exam source. Some GK facts change over time, so verify important facts, especially office-holders and figures, from official or trusted sources.";
