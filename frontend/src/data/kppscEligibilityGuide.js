/**
 * Single source of truth for /government-exams/kppsc/eligibility
 * (visible content, FAQ JSON-LD and the PDF download).
 *
 * Block types: { type: "p" | "h3", text } | { type: "ul", items } | { type: "table", head, rows }
 * Inline links: [anchor](/path). Bold: **text**.
 * FACT SAFETY: no ages, relaxations, quotas, fees, dates or degree percentages.
 * Every factual statement is listed in MANUAL_TODO.md.
 */

export const kppscEligibilityMeta = {
  path: "/government-exams/kppsc/eligibility",
  h1: "KPPSC Eligibility Criteria: Age, Education and Domicile Explained",
  // Layout template appends " | PakLearners".
  title: "KPPSC Eligibility: Age, Education & Domicile",
  description:
    "KPPSC eligibility explained: how to read the advertisement for qualification, age, domicile and experience, which documents to keep and mistakes to avoid.",
  datePublished: "2026-08-01",
  dateModified: "2026-12-10",
  dateModifiedLabel: "10 December 2026",
  pdfPath: "/downloads/kppsc-eligibility-checklist.pdf",
};

export const KPPSC_OFFICIAL_SITE = "https://www.kppsc.gov.pk";

export const kppscEligibilityIntro = [
  "KPPSC does not have one eligibility rule for everyone. Each post comes with its own conditions, and they are printed in the advertisement for that post. Below you will learn what those conditions are, how to check them against your own documents, and the mistakes that get applications rejected.",
];

export const kppscEligibilitySections = [
  {
    id: "how-it-works",
    title: "How KPPSC eligibility works",
    blocks: [
      {
        type: "p",
        text: "Every KPPSC post has its own required qualification, age range, experience and domicile condition. An Assistant post, a lecturer post and a medical officer post can have completely different requirements, even when they are advertised together. The [KPPSC syllabus by post type](/government-exams/kppsc/syllabus) shows how much the tests differ too. If your highest qualification is matric, our [matric level jobs guide](/government-exams/matric-level-jobs) covers the lower-grade posts open to you.",
      },
      {
        type: "p",
        text: "General rules can change through government policy or new service rules. So keep one rule in mind: the advertisement always wins. If a friend, a coaching centre or even an older page on the internet says something different from your ad, follow the ad. You can see current posts on our [KPPSC jobs page](/government-exams/kppsc/jobs).",
      },
    ],
  },
  {
    id: "what-ads-check",
    title: "The things every advertisement checks",
    blocks: [
      { type: "p", text: "Open any KPPSC advertisement and look for these conditions for your post:" },
      {
        type: "ul",
        items: [
          "**Educational qualification:** the degree level and subject asked for, and sometimes a minimum division or grade. Some posts also need professional registration.",
          "**Age limit:** the lower and upper age, and any age relaxation allowed for specific categories under government rules.",
          "**Domicile:** if you need a Khyber Pakhtunkhwa domicile, and sometimes a particular district or zone for that post.",
          "**Experience:** asked for some senior or technical posts, with the type of experience spelled out.",
          "**Nationality and character:** you must be a citizen of Pakistan and meet the character and health conditions in the ad.",
          "**Fee and last date:** the application fee, how to pay it and the closing date. Miss these and the rest does not matter.",
        ],
      },
      {
        type: "p",
        text: "The exact figures for each of these are in the ad. Check the latest KPPSC advertisement rather than relying on numbers you heard for another post.",
      },
    ],
  },
  {
    id: "check-eligibility",
    title: "How to check if you are eligible",
    blocks: [
      { type: "h3", text: "1. Open the official advertisement" },
      { type: "p", text: "Download the PDF from the KPPSC website. Screenshots on WhatsApp often cut off conditions." },
      { type: "h3", text: "2. Find your post" },
      {
        type: "p",
        text: "Ads list many posts by serial number. Note the number of your post, because the conditions sit next to it.",
      },
      { type: "h3", text: "3. Match each condition one by one" },
      {
        type: "p",
        text: "Make a small table: condition on the left, your document on the right. Qualification, age, domicile, experience. Tick only what you can prove on paper.",
      },
      { type: "h3", text: "4. Check the date on which age is counted" },
      {
        type: "p",
        text: "Age is worked out on a date that the ad specifies. Calculate your age on that exact date, not today.",
      },
      { type: "h3", text: "5. Keep your documents ready" },
      { type: "p", text: "Scan everything before you start the online form so nothing holds you up near the deadline." },
      { type: "h3", text: "6. Ask the commission if something is unclear" },
      {
        type: "p",
        text: "If your degree title or domicile does not match the ad's wording exactly, contact KPPSC before applying. A short call or email can save you from a rejected application.",
      },
    ],
  },
  {
    id: "documents",
    title: "Documents to keep ready",
    blocks: [
      {
        type: "ul",
        items: [
          "CNIC",
          "Domicile certificate",
          "Degrees and transcripts (and matric certificate for date of birth)",
          "Recent photographs",
          "Experience certificates, if the post asks for experience",
          "Fee challan or proof of online payment",
        ],
      },
      {
        type: "p",
        text: "This is a general list. The advertisement and the online form tell you the exact documents, the format and whether attested copies are needed for later stages.",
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
          "**Counting age on the wrong date.** Students count from the day they apply. The ad fixes a different date, and being over by a few days can mean rejection.",
          "**Applying without domicile proof.** Some candidates plan to get domicile later. If the ad needs it at the time of applying, that is too late.",
          "**Degree not recognised or not yet declared.** Check that your degree is from a recognised institution and that your result is out, unless the ad clearly allows awaited results.",
          "**Missing the fee deadline.** Banks and online systems get slow in the last days. Pay early and keep the receipt.",
          "**Using old advertisement information.** Conditions from last year's ad for the same post may have changed. Read the current one.",
        ],
      },
    ],
  },
  {
    id: "latest-advertisement",
    title: "Where to find the latest advertisement",
    blocks: [
      {
        type: "p",
        text: "The only reliable source is the [official KPPSC website](https://www.kppsc.gov.pk), where advertisements are posted as PDFs along with corrigenda and test schedules. Ads are also printed in major newspapers, and our [latest government jobs page](/jobs) collects openings from several commissions.",
      },
      {
        type: "p",
        text: "On PakLearners, the [KPPSC jobs page](/government-exams/kppsc/jobs) explains how to read the posts currently listed, and the [KPPSC test schedule](/government-exams/kppsc/test-schedule) tracks test dates once they are announced. Always match what you read here against the official PDF.",
      },
    ],
  },
  {
    id: "continue",
    title: "Continue your KPPSC preparation",
    blocks: [
      {
        type: "ul",
        items: [
          "[KPPSC preparation guide with an 8-week study plan](/government-exams/kppsc/preparation)",
          "[KPPSC syllabus by post type](/government-exams/kppsc/syllabus)",
          "[KPPSC test schedule tracker](/government-exams/kppsc/test-schedule)",
          "[KPPSC MCQs](/government-exams/kppsc/mcqs) and [KPPSC past papers](/past-papers/kppsc)",
          "[KPPSC online practice tests](/government-exams/kppsc/online-tests)",
          "[PMS exam guide](/government-exams/pms), if you are aiming for the provincial management service",
          "[CSS exam guide](/government-exams/css), if you are also thinking about federal service",
          "[Full KPPSC exam guide](/government-exams/kppsc) and [how to prepare for KPPSC exams in 2026](/blog/how-to-prepare-for-kppsc-exams-2026)",
        ],
      },
    ],
  },
];

/** Visible FAQ. FAQPage JSON-LD uses this exact array. */
export const kppscEligibilityFaqs = [
  {
    q: "Who can apply for KPPSC posts?",
    a: "Anyone who meets the conditions printed for that specific post can apply. In practice that means the right degree, an age inside the limit on the counting date, the domicile the post asks for, and any experience required. Two people can be eligible for completely different KPPSC posts from the same ad.",
  },
  {
    q: "Is a domicile required for KPPSC jobs?",
    a: "Most KPPSC posts ask for a Khyber Pakhtunkhwa domicile, and some go further and ask for a particular district or zone. Do not assume; the domicile condition is written against each post in the ad. If you hold a domicile from another province, read the condition carefully before paying the fee.",
  },
  {
    q: "Is the age limit the same for all KPPSC posts?",
    a: "No. The minimum and maximum age change from post to post, and some categories of candidates may get relaxation under government rules. The ad states the limits, any relaxation and the date your age is counted on. Work it out for your post only.",
  },
  {
    q: "Can I apply if my degree result is awaited?",
    a: "Only if the advertisement allows it. Many posts require the qualification to be complete by the closing date, and a result card or degree may be checked later. If the ad is silent or unclear, ask KPPSC directly before you apply, rather than risking rejection after the test.",
  },
  {
    q: "Where do I find the latest KPPSC advertisement?",
    a: "Go to the official KPPSC website, kppsc.gov.pk, and open the advertisements section. Download the full PDF, not a cropped image. Newspapers also carry the ads. Our KPPSC jobs and test schedule pages help you follow up, but the official PDF is what counts.",
  },
  {
    q: "What if I miss the last date?",
    a: "Usually your application will not be accepted after the closing date. Sometimes KPPSC extends a date through a notice, so check the website, but never plan around an extension. Note the closing date when the ad comes out and finish your form and fee well before it.",
  },
];

export const kppscEligibilityDisclaimer =
  "PakLearners is a study aid, not an official KPPSC website. Eligibility conditions, age limits, relaxations, fees and dates are set in each advertisement and can change. Confirm everything on the [official KPPSC website](https://www.kppsc.gov.pk) before you apply.";

export const kppscEligibilityQuickLinks = [
  { name: "KPPSC preparation guide", path: "/government-exams/kppsc/preparation" },
  { name: "KPPSC jobs", path: "/government-exams/kppsc/jobs" },
  { name: "KPPSC syllabus", path: "/government-exams/kppsc/syllabus" },
  { name: "KPPSC test schedule", path: "/government-exams/kppsc/test-schedule" },
  { name: "KPPSC MCQs", path: "/government-exams/kppsc/mcqs" },
  { name: "KPPSC past papers", path: "/past-papers/kppsc" },
  { name: "KPPSC online tests", path: "/government-exams/kppsc/online-tests" },
  { name: "PMS exam guide", path: "/government-exams/pms" },
];

export const kppscEligibilityUi = {
  crumb: "Eligibility",
  eyebrow: "KPPSC · Qualification · Age · Domicile",
  faqTitle: "KPPSC eligibility FAQs",
  resourcesTitle: "KPPSC Resources",
  downloadLabel: "Download Eligibility Checklist (PDF)",
  downloadNote:
    "Download this guide as a free PDF, with a printable eligibility checklist to fill in from your advertisement.",
  primary: { name: "KPPSC Preparation", path: "/government-exams/kppsc/preparation" },
  secondary: { name: "KPPSC Jobs", path: "/government-exams/kppsc/jobs" },
};

export const kppscEligibilityGuide = {
  meta: kppscEligibilityMeta,
  intro: kppscEligibilityIntro,
  sections: kppscEligibilitySections,
  faqs: kppscEligibilityFaqs,
  disclaimer: kppscEligibilityDisclaimer,
  quickLinks: kppscEligibilityQuickLinks,
  ui: kppscEligibilityUi,
};
