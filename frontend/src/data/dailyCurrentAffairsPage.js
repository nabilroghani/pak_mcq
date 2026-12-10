/**
 * Static content for /current-affairs/daily (visible text, FAQ JSON-LD, PDF download).
 * The dated item list is NOT here: it comes live from the MCQ database (lib/dailyCurrentAffairs.js).
 *
 * Inline links: [anchor](/path). Bold: **text**.
 * FACT SAFETY: no events, dates, percentages or question counts. See MANUAL_TODO.md.
 */

export const dailyCaMeta = {
  path: "/current-affairs/daily",
  h1: "Daily Current Affairs for Government Jobs in Pakistan",
  // Layout template appends " | PakLearners".
  title: "Daily Current Affairs MCQs for Govt Jobs",
  description:
    "Daily current affairs MCQs for FPSC, PPSC and KPPSC tests, newest first with dates, plus a simple study routine, common mistakes and FAQs.",
  pdfPath: "/downloads/daily-current-affairs-study-plan.pdf",
  perPage: 20,
};

export const dailyCaIntro = [
  "Current affairs is the one subject you cannot finish once and forget. This page lists the newest current affairs MCQs on PakLearners, each with the date it was added, so you can revise a little every day. It is built for students preparing for FPSC, PPSC, KPPSC and other government job tests in Pakistan.",
];

/** Intro shown above the live list. */
export const dailyCaListIntro =
  "Questions are shown newest first, 20 per page. Read the question, pick your answer, then open the answer to check yourself.";

export const dailyCaEmptyNote =
  "No daily current affairs MCQs have been published here yet. New updates are added regularly. Until then, keep your daily habit going with the recently added general knowledge MCQs below.";

/**
 * Sections after the live list. Blocks:
 *  { type: "p", text } | { type: "ul", items } | { type: "h3", text }
 */
export const dailyCaSections = [
  {
    id: "how-much-is-asked",
    title: "How much current affairs is asked in govt job tests?",
    blocks: [
      {
        type: "p",
        text: "It depends on the post and the commission. In most general recruitment tests, current affairs sits next to general knowledge and Pakistan Studies, and the three often overlap. A question about a new appointment or a recent summit can appear under any of these headings.",
      },
      {
        type: "p",
        text: "For bigger competitive exams like CSS and PMS, current affairs becomes a full written paper where you need analysis, not just names. For smaller posts it may be a handful of MCQs. Either way, the share of marks is set by each advertisement and syllabus, so check the latest one from your commission before you decide how much time to give it. Just do not skip it because it feels endless. A little every day keeps it under control.",
      },
    ],
  },
  {
    id: "how-to-study",
    title: "How to study daily current affairs",
    blocks: [
      { type: "h3", text: "1. Pick one source and stick to it" },
      {
        type: "p",
        text: "One good newspaper or one reliable news site is enough. Jumping between five sources wastes time and fills your head with the same story told five ways.",
      },
      { type: "h3", text: "2. Note only what can become an MCQ" },
      {
        type: "p",
        text: "Names, posts, places, dates, agreements, firsts and winners. Skip opinions and long debates unless you are writing a CSS or PMS paper.",
      },
      { type: "h3", text: "3. Keep notes in topic buckets" },
      {
        type: "p",
        text: "Use separate pages for Pakistan, international, economy, sports, appointments and awards. When test week comes, you revise one bucket at a time instead of flipping through a messy diary.",
      },
      { type: "h3", text: "4. Spend 20 to 30 minutes a day" },
      {
        type: "p",
        text: "Short and daily beats long and weekly. Read in the morning, write your points in the evening.",
      },
      { type: "h3", text: "5. Revise every Sunday with MCQs" },
      {
        type: "p",
        text: "Read your week's notes once, then solve MCQs on the same topics. Our [Pakistan current affairs MCQs](/category/pak-current-affairs) and [important current affairs MCQs](/current-affairs/important-mcqs) are good for this.",
      },
      { type: "h3", text: "6. Let small details go" },
      {
        type: "p",
        text: "You do not need every minister of every country. Focus on top posts, big events and anything linked to Pakistan. A small story that disappeared after one day rarely deserves a line in your notes.",
      },
    ],
  },
  {
    id: "common-mistakes",
    title: "Common mistakes students make",
    blocks: [
      {
        type: "ul",
        items: [
          "**Reading everything.** Students read the whole paper cover to cover and remember almost none of it. Selection matters more than volume.",
          "**Ignoring names and dates.** Knowing that a summit happened is not enough. MCQs ask where, when and who chaired it.",
          "**Starting a week before the test.** Months of news cannot be crammed in a few nights. Of all the mistakes here, this one costs the most marks.",
          "**Skipping monthly revision.** Without a monthly recap, what you read in the first weeks is gone by test day. Use [monthly current affairs](/current-affairs/monthly) to close each month.",
        ],
      },
    ],
  },
  {
    id: "topics-that-matter",
    title: "Topics that usually matter",
    blocks: [
      {
        type: "p",
        text: "Test makers return to the same kinds of news. Give these categories most of your attention:",
      },
      {
        type: "ul",
        items: [
          "Pakistan politics, government and the economy (budget, major projects, key policies)",
          "International organisations and summits, such as the UN, SCO, OIC and SAARC",
          "Important appointments in Pakistan and abroad",
          "National and international awards",
          "Major sports events and their winners",
          "Science, technology and space news",
        ],
      },
      {
        type: "p",
        text: "For deeper reading by region, see [Pakistan current affairs](/current-affairs/pakistan) and [international current affairs](/current-affairs/international). Pair them with [general knowledge MCQs](/category/general-knowledge), because static GK and current affairs often meet in the same question.",
      },
    ],
  },
  {
    id: "more-practice",
    title: "More current affairs and test practice",
    blocks: [
      {
        type: "ul",
        items: [
          "[Monthly current affairs](/current-affairs/monthly): revise each month in one sitting.",
          "[Pakistan current affairs](/current-affairs/pakistan): national politics, economy and appointments.",
          "[International current affairs](/current-affairs/international): world events and organisations.",
          "[Important current affairs MCQs](/current-affairs/important-mcqs): the questions worth revising twice.",
          "[Pakistan current affairs MCQ bank](/category/pak-current-affairs): practice by category.",
          "[General knowledge MCQs](/category/general-knowledge): the static GK that sits next to current affairs.",
          "[FPSC MCQs with answers](/mcqs/fpsc): subject-wise practice for federal tests.",
          "[FPSC exam guide](/government-exams/fpsc): how federal recruitment works.",
          "[CSS exam in Pakistan guide](/government-exams/css): where current affairs is a full paper.",
          "[Free online tests](/online-tests): timed practice once your notes are ready.",
        ],
      },
    ],
  },
];

/** Visible FAQ. FAQPage JSON-LD uses this exact array. */
export const dailyCaFaqs = [
  {
    q: "How often is this page updated?",
    a: "The list on this page is pulled from our question bank automatically and refreshed every hour, so new current affairs MCQs show up here within an hour of being published. The date next to each question shows when it was added. If nothing new has appeared for a while, use that time to revise the older items.",
  },
  {
    q: "Is this enough current affairs for FPSC, PPSC or KPPSC?",
    a: "Treat it as practice and revision, not your only source. You still need to follow the news yourself from one reliable paper or site. Use these MCQs to test what you have read. For CSS and PMS, where current affairs is a written paper, you will also need editorials and analysis.",
  },
  {
    q: "How many hours a day should I give to current affairs?",
    a: "For most government job tests, half an hour a day is plenty if you are regular. Reading for three hours one day and nothing for a week does not work. If you are preparing for CSS or PMS, add extra time on weekends for editorials and essay-style notes.",
  },
  {
    q: "Where can I find monthly current affairs?",
    a: "Open our monthly current affairs page for a month-by-month revision routine. A good habit is to finish each month with one sitting: read your topic notes, then solve MCQs on that month. It keeps old news from slipping away before your test.",
  },
  {
    q: "How do I remember dates and names?",
    a: "Write them, do not just read them. Keep a small table with the event, the place, the date and the person involved. Say it out loud once. Then test yourself with MCQs a few days later. Linking a name to something you already know, like a city or an older event, also helps.",
  },
];

/** Weekly notes sheet (same as the printable sheet in the PDF study plan). */
export const dailyCaNotesSheet = {
  id: "notes-sheet",
  title: "Weekly Current Affairs Notes Sheet",
  intro: "Copy this sheet into your notebook or print it from the PDF. Fill one row a day, then use the Sunday line for your weekly MCQ revision.",
  columns: ["Day", "Pakistan", "International", "Economy", "Sports", "Appointments", "Awards", "Science & Tech"],
  days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  weekLabel: "Week of: ____________",
  footer: "Sunday revision: MCQs solved ____ · Wrong answers ____ · Topics to revisit: ____________",
};

export const dailyCaDisclaimer =
  "PakLearners is a study aid, not a news agency or an official commission website. Questions are prepared for exam practice. Before a test, verify important facts such as names, posts and dates from official websites or trusted news sources.";
