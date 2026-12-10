/**
 * Editorial copy for the server-rendered hubs (intro, how-to steps, FAQs).
 * Keyed by "<kind>/<slug>".
 *
 * Rules for this file (SEO_FIX_PLAN.md, Phase 5):
 * - No exam dates, fees, age limits, marks, seats, eligibility rules or syllabus specifics.
 *   Anything like that belongs on the official website, which every exam hub links to.
 * - FAQ answers must not contain facts that need verification; they are shown on the page
 *   and repeated in FAQPage JSON-LD word for word.
 * - Commission descriptions below are general, public descriptions of what each body does;
 *   they are listed in MANUAL_TODO.md for a quick owner check.
 */

/** One-line description of each testing body (used inside the intros). */
const PROFILES = {
  fpsc: "the Federal Public Service Commission, which recruits for posts in federal ministries, departments and attached organisations and conducts the CSS competitive examination",
  ppsc: "the Punjab Public Service Commission, which recruits for Punjab government departments, from lecturers and tehsildars to assistants and inspectors",
  etea: "the Educational Testing and Evaluation Agency of Khyber Pakhtunkhwa, which runs recruitment tests for many KP government departments as well as admission tests",
  nts: "the National Testing Service, which conducts recruitment tests on behalf of many public and private organisations, as well as academic tests",
  spsc: "the Sindh Public Service Commission, which recruits for Sindh government posts and conducts the Combined Competitive Examination (CCE)",
  bpsc: "the Balochistan Public Service Commission, which recruits for posts in Balochistan government departments",
  ajkpsc: "the Azad Jammu & Kashmir Public Service Commission, which recruits for posts in the AJK government",
};

const NAMES = { fpsc: "FPSC", ppsc: "PPSC", etea: "ETEA", nts: "NTS", spsc: "SPSC", bpsc: "BPSC", ajkpsc: "AJKPSC" };

/** Body-specific advice so the exam hubs are not interchangeable. */
const FOCUS = {
  fpsc: "Because FPSC posts are federal, questions about national institutions, the constitution and international affairs carry more weight than province-specific topics.",
  ppsc: "PPSC papers are set for Punjab posts, so keep a short list of Punjab-specific facts alongside your national General Knowledge and Pakistan Studies revision.",
  etea: "ETEA tests are set for Khyber Pakhtunkhwa departments, so add Khyber Pakhtunkhwa affairs to your revision alongside the national subjects.",
  nts: "Because NTS tests are set for many different organisations, the paper you sit depends on the post — read the test details for your organisation before choosing what to revise.",
  spsc: "SPSC papers are set for Sindh posts, so add Sindh-specific affairs to your revision alongside national General Knowledge and Pakistan Studies.",
  bpsc: "BPSC papers are set for Balochistan posts, so add Balochistan-specific affairs to your revision alongside national General Knowledge and Pakistan Studies.",
  ajkpsc: "AJKPSC papers are set for Azad Jammu & Kashmir posts, so revise Kashmir-related history and affairs alongside national General Knowledge and Pakistan Studies.",
};

function mcqHub(slug) {
  const n = NAMES[slug];
  return {
    introTitle: `About ${n} MCQs Practice`,
    intro: [
      `${n} MCQs on this page are organised around the subjects that written tests for ${n} posts are built on. ${n} is ${PROFILES[slug]}. Every advertisement sets its own syllabus, so this hub is not an official ${n} question bank; instead it points you to large, answered subject banks that you can work through at your own pace.`,
      `Each bank shows the correct answer under every question, so you can study in reading mode first and then switch to quiz mode to test yourself. ${FOCUS[slug]} Start with the subjects named in your post's syllabus, then add Current Affairs, which changes every month.`,
      `Keep a list of the questions you get wrong and return to them a week later — spaced revision is what turns a large bank into marks. When a subject starts to feel easy, move on to the ${n} past paper guide and the timed online tests linked below.`,
    ],
    howTo: [
      `Open the advertisement for your ${n} post and note the subjects in its syllabus.`,
      "Pick the matching subject bank below and read 20 questions at a time with the answers visible.",
      "Switch to quiz mode for the same set and note every question you miss.",
      `Revise the missed questions after a few days, then test yourself again with a timed online test.`,
    ],
    faqs: [
      {
        q: `Are these official ${n} questions?`,
        a: `No. PakLearners is not affiliated with ${n}. These are subject practice MCQs with answers for the general-ability parts of written tests. Always follow the syllabus in the official ${n} advertisement.`,
      },
      {
        q: `Which subjects should I start with for ${n}?`,
        a: `Start with the subjects listed in the syllabus for your post. If the paper includes general ability, the General Knowledge, Pakistan Studies, Islamic Studies and Everyday Science banks on this page are a good base.`,
      },
      {
        q: `Are the ${n} MCQs on PakLearners free?`,
        a: "Yes. All MCQs, answers and online tests on PakLearners are free to use.",
      },
    ],
  };
}

function pastPaperHub(slug) {
  const n = NAMES[slug];
  return {
    introTitle: `About ${n} Past Papers`,
    intro: [
      `${n} past papers show you how questions are actually framed — the mix of subjects, the level of difficulty and the topics that keep coming back. ${n} is ${PROFILES[slug]}.`,
      `We publish a past paper collection only after its questions have been checked, and there is no checked ${n} collection on PakLearners yet. This hub is honest about that: it links to the full past paper guides we have published for other bodies (FPSC, PPSC, KPPSC, MOD and AJKPSC), which show the method step by step, and to answered subject banks covering the same general-ability areas. ${FOCUS[slug]}`,
      `The method carries over to any paper: read it once without answering, list the subjects and topics it covers, then solve it against a timer and mark every question you missed. Use the official ${n} website for any paper the body itself publishes.`,
    ],
    howTo: [
      "Open one of the past paper guides below and read how a paper is broken down by subject.",
      `Collect any ${n} papers published on the official website and apply the same breakdown.`,
      "Solve each paper against a timer, then check your answers.",
      "Practise the weak subjects in the subject banks below before attempting the next paper.",
    ],
    faqs: [
      {
        q: `Does PakLearners have solved ${n} past papers?`,
        a: `Not yet. Until a checked ${n} collection is published here, use the past paper guides for other commissions to learn the method and the answered subject MCQs on this page to practise.`,
      },
      {
        q: "How should I use a past paper?",
        a: "Read the paper once to see which subjects and topics it covers, solve it against a timer, then review every wrong answer and revise those topics before the next paper.",
      },
      {
        q: `Where can I find the official ${n} syllabus?`,
        a: `On the official ${n} website, linked on this page. Syllabus, dates and eligibility change with each advertisement, so always check the official source.`,
      },
    ],
  };
}

function onlineTestHub(slug) {
  const n = NAMES[slug];
  return {
    introTitle: `About ${n} Online Tests`,
    intro: [
      `${n} online tests help you practise answering MCQs against the clock before the real paper. ${n} is ${PROFILES[slug]}.`,
      `There is no separate ${n}-branded mock test on PakLearners yet, so this hub lists the timed tests that are live today — the Quiz of the Day, the MOD mock test and the KPPSC post-wise tests — together with the subject banks that have a quiz mode. They cover general-ability subjects such as General Knowledge, Pakistan Studies, Islamic Studies and Everyday Science, so they are useful practice whichever body you are applying to. ${FOCUS[slug]}`,
      "Treat each test like the real thing: set a timer, do not look up answers, and review every wrong option afterwards. Track your score over a few weeks — steady improvement on timed sets matters more than one high score.",
    ],
    howTo: [
      "Choose a test or a subject bank below and note your start time.",
      "Answer every question without checking notes, then submit.",
      "Read the explanation or correct answer for each mistake.",
      "Repeat a similar test a week later and compare your score.",
    ],
    faqs: [
      {
        q: `Is there an official ${n} online test on PakLearners?`,
        a: `No. PakLearners is not affiliated with ${n}. The tests here are practice tests on general-ability subjects to build speed and accuracy.`,
      },
      {
        q: "Are the online tests free?",
        a: "Yes. All online tests, MCQs and answers on PakLearners are free to use.",
      },
      {
        q: "How often should I take a timed test?",
        a: "Once or twice a week works well while you are still covering the syllabus. In the final month before your paper, take several timed tests a week.",
      },
    ],
  };
}

export const hubContent = {
  ...Object.fromEntries(["ppsc", "etea", "nts", "spsc", "bpsc"].map((s) => [`mcqs/${s}`, mcqHub(s)])),
  ...Object.fromEntries(["bpsc", "etea", "nts", "spsc"].map((s) => [`past-papers/${s}`, pastPaperHub(s)])),
  ...Object.fromEntries(
    ["ajkpsc", "bpsc", "etea", "fpsc", "nts", "ppsc", "spsc"].map((s) => [`online-tests/${s}`, onlineTestHub(s)])
  ),

  "current-affairs/pakistan": {
    introTitle: "About Pakistan Current Affairs",
    intro: [
      "Pakistan current affairs covers national events that examiners like to test: appointments to constitutional and government offices, new laws and amendments, the federal budget and economic indicators, major development projects, sports results and national awards.",
      "Current affairs questions appear in the general-ability part of many written tests, and they are the one area you cannot prepare for from an old book. The most reliable approach is a short daily habit: read one national newspaper, note the names, numbers and places in a notebook, and revise the notebook every week.",
      "Use the daily current affairs page for the habit, the Pakistan Current Affairs MCQ bank to test yourself, and the General Knowledge and Pakistan Studies banks for the background that current events build on. Always check the date of any fact you memorise — current affairs go out of date quickly. If you are preparing for a provincial exam, add your province's own news to the same notebook; it is often tested alongside national events.",
    ],
    howTo: [
      "Read the daily current affairs page and add new names and figures to your notebook.",
      "Once a week, revise the notebook and attempt the Pakistan current affairs MCQs.",
      "Fill gaps in background knowledge with the Pakistan Studies and General Knowledge banks.",
      "Before your exam, revise the last 6–12 months of notes.",
    ],
    faqs: [
      {
        q: "How far back should I revise Pakistan current affairs?",
        a: "Focus on the last 6 to 12 months before your exam, with extra attention to the most recent months.",
      },
      {
        q: "Where do I start if I have never followed current affairs?",
        a: "Start with the daily current affairs page and a weekly revision of your notes, then test yourself with MCQs once a week.",
      },
      {
        q: "Are current affairs MCQs on PakLearners free?",
        a: "Yes. All MCQs, answers and online tests on PakLearners are free to use.",
      },
    ],
  },
  "current-affairs/international": {
    introTitle: "About International Current Affairs",
    intro: [
      "International current affairs covers the world events that competitive exams test most often: summits and treaties, elections and changes of government, international organisations and their heads, conflicts and peace processes, climate conferences, and Pakistan's relations with other countries.",
      "World affairs questions reward context more than memorisation. When you read about an event, note who was involved, where it happened, which organisation hosted it and why it matters to Pakistan. A one-line entry like that is easier to recall in an MCQ than a long article.",
      "This hub links the World Current Affairs MCQ bank, the General Knowledge bank for background on countries and organisations, and the daily current affairs page for the reading habit. Check the date of every fact you note, because offices and agreements change quickly. Maps help too: when a place is in the news, find it on a map and note its capital, neighbours and region, because geography and world affairs questions often overlap.",
    ],
    howTo: [
      "Read the international section of a daily newspaper or the daily current affairs page.",
      "Write one line per event: who, where, which organisation, why it matters to Pakistan.",
      "Test yourself weekly with the World Current Affairs and General Knowledge MCQs.",
      "Revise organisations and their heads regularly — they are asked often.",
    ],
    faqs: [
      {
        q: "Which international topics are asked most in exams?",
        a: "International organisations and their heads, major summits and agreements, and Pakistan's foreign relations are common themes. Your post's syllabus is the final guide.",
      },
      {
        q: "How do I remember world affairs for MCQs?",
        a: "Keep one-line notes for each event and revise them weekly, then test yourself with MCQs to fix the details.",
      },
      {
        q: "Is this page enough for current affairs preparation?",
        a: "Use it together with a daily newspaper and the daily current affairs page; this hub organises the practice, not the news itself.",
      },
    ],
  },
  "current-affairs/monthly": {
    introTitle: "About Monthly Current Affairs",
    intro: [
      "Monthly current affairs revision turns a month of daily reading into a short summary you can revise quickly before an exam. It is the layer between your daily habit and the final weeks of preparation.",
      "At the end of every month, go back through your daily notes and keep only what an examiner could reasonably ask: new appointments, national and international agreements, important laws, economic figures, awards and major sports results. Group them under Pakistan and world headings and keep each entry to one line.",
      "This hub links the daily current affairs page that feeds your monthly summary, the Pakistan and World Current Affairs MCQ banks to test it, and the General Knowledge bank for background. In the last month before your exam, revise your monthly summaries in order, starting with the most recent. A summary you have written yourself is far easier to revise than a downloaded one, so keep yours short, dated and in your own words.",
    ],
    howTo: [
      "Follow the daily current affairs page through the month.",
      "On the last day of the month, shorten your notes into a one-page summary.",
      "Test the summary with Pakistan and World Current Affairs MCQs.",
      "Before your exam, revise the summaries from newest to oldest.",
    ],
    faqs: [
      {
        q: "How many months of current affairs should I revise?",
        a: "Most candidates revise the last 6 to 12 months; give the most recent months the most time.",
      },
      {
        q: "What should a monthly summary include?",
        a: "Only facts an examiner could ask: names, offices, agreements, laws, figures, awards and dates, one line each.",
      },
      {
        q: "Is a monthly summary better than daily notes?",
        a: "You need both: daily notes to capture events and a monthly summary to revise them quickly.",
      },
    ],
  },
  "current-affairs/important-mcqs": {
    introTitle: "About Important Current Affairs MCQs",
    intro: [
      "Important current affairs MCQs are the questions that test whether you have kept up with recent national and world events. They appear in the general-ability part of many written tests, and they change every year, so old question banks are of limited use here.",
      "This hub gathers the practice you need in one place: the Pakistan and World Current Affairs MCQ banks, the General Knowledge bank for the background behind current events, and the daily current affairs page that keeps your notes up to date. Check the number of questions shown on each bank before you start, and always check the date of a fact before you memorise it.",
      "Practise in short sets of 20 questions. Read with answers visible first, then take the same set in quiz mode and note the questions you missed. Revise those questions after a week — repeated practice on recent topics is what makes current affairs reliable marks.",
    ],
    howTo: [
      "Choose the Pakistan or World Current Affairs bank below.",
      "Read 20 questions with answers, then retake them in quiz mode.",
      "Note every missed question with its date and source.",
      "Revise your missed questions weekly and before the exam.",
    ],
    faqs: [
      {
        q: "Why do current affairs MCQs go out of date?",
        a: "Office holders, agreements and figures change, so an answer that was right last year can be wrong today. Always check the date of a fact.",
      },
      {
        q: "How many current affairs MCQs should I practise?",
        a: "Practise steadily rather than in bulk: a short set every few days, with weekly revision of the questions you missed.",
      },
      {
        q: "Are these MCQs free?",
        a: "Yes. All MCQs, answers and online tests on PakLearners are free to use.",
      },
    ],
  },

  "study-resources/syllabus": {
    introTitle: "How to Use an Exam Syllabus",
    intro: [
      "The syllabus is the most important document in your preparation: it tells you which subjects are tested, and it is published by the recruiting body with each advertisement or exam notice. Syllabus details change between posts and years, so PakLearners does not reproduce them here — this hub shows you where to find the official syllabus and how to turn it into a study plan.",
      "Once you have the official syllabus, break it into subjects and topics, mark the ones you already know, and give the rest a week-by-week slot. Match every subject to a practice source: the subject MCQ banks for general ability, past paper guides for question style, and timed online tests for speed.",
      "The exam guides linked below explain each commission's process and link to its official website. Read the syllabus again every few weeks — it keeps your preparation focused on what is actually tested. If the syllabus names a subject you have never studied, start it first, because unfamiliar subjects take the longest to cover.",
    ],
    howTo: [
      "Download the syllabus from the official website or advertisement for your post.",
      "List every subject and topic, and mark the ones you already know.",
      "Give each remaining topic a slot in your weekly plan.",
      "Match each topic to an MCQ bank, a past paper guide or an online test below.",
    ],
    faqs: [
      {
        q: "Where do I get the official syllabus?",
        a: "From the recruiting body's official website or the advertisement for your post. Each exam guide on PakLearners links to the official website.",
      },
      {
        q: "Why doesn't PakLearners list the full syllabus?",
        a: "Syllabus details change between posts and years. Linking to the official source avoids out-of-date information.",
      },
      {
        q: "How do I turn a syllabus into a study plan?",
        a: "List the topics, mark what you already know, give the rest a weekly slot and match each one to a practice source.",
      },
    ],
  },
  "study-resources/exam-tips": {
    introTitle: "Exam Tips for MCQ-Based Tests",
    intro: [
      "Most government recruitment tests in Pakistan start with an MCQ-based written paper, and the habits you build before test day matter as much as how much you have read. These tips focus on what you control: time, accuracy and revision.",
      "Practise against a timer from the start, not only in the last week. Read every option before choosing, because the first option that looks right is often a distractor. If a question is taking too long, mark it and move on, then come back once you have answered the rest. Check the instructions on the paper for how wrong answers are marked, and decide your guessing strategy before the exam, not during it.",
      "In the final weeks, stop adding new material and revise what you have already studied: your notes, your list of missed questions and the most recent current affairs. Sleep well the night before — accuracy drops quickly when you are tired.",
    ],
    howTo: [
      "Take one timed test a week from the start of your preparation.",
      "Keep a list of every MCQ you get wrong and why.",
      "Revise the list weekly instead of re-reading whole books.",
      "In the final weeks, revise only — do not start new topics.",
    ],
    faqs: [
      {
        q: "Should I guess when I don't know an answer?",
        a: "It depends on how the paper marks wrong answers. Read the instructions for your test and decide your strategy in advance.",
      },
      {
        q: "How do I improve my speed in MCQ tests?",
        a: "Practise with a timer regularly, skip questions that take too long and return to them at the end.",
      },
      {
        q: "What should I do in the last week before the exam?",
        a: "Revise your notes and missed questions, go over recent current affairs and avoid starting new topics.",
      },
    ],
  },
  "study-resources/study-notes": {
    introTitle: "About Study Notes",
    intro: [
      "Good study notes are short, written in your own words and built for revision, not for reading once. This hub links the subject banks and guides you can use to build and test notes for competitive exams.",
      "For each subject, start with the syllabus topics and write one page per topic: key names, dates, places and definitions, in short lines. Then test the page with 20 MCQs from the matching subject bank and add anything you missed. Over a few weeks your notes become a record of exactly what you need to revise, which is far more useful than a full textbook in the final month.",
      "Use the General Knowledge, Pakistan Studies, Islamic Studies and Everyday Science banks for the general-ability subjects, and the exam guides for how each commission organises its paper. Date each page when you write it and again each time you revise it, so you can see which topics have gone longest without a review.",
    ],
    howTo: [
      "Write one page of notes per syllabus topic, in short lines.",
      "Test the page with 20 MCQs from the matching subject bank.",
      "Add every missed fact to the page.",
      "Revise your notes weekly and before the exam.",
    ],
    faqs: [
      {
        q: "Should I make my own notes or use ready-made notes?",
        a: "Your own short notes are easier to revise. Use ready-made material as a source, then summarise it in your own words.",
      },
      {
        q: "How long should notes be?",
        a: "As short as possible: one page per topic is a good target for MCQ-based exams.",
      },
      {
        q: "How do I check whether my notes are complete?",
        a: "Test them with MCQs from the matching subject bank and add anything you get wrong.",
      },
    ],
  },
  "study-resources/preparation-guides": {
    introTitle: "About Preparation Guides",
    intro: [
      "Preparation guides explain how to prepare for a specific exam or commission: what the process looks like, which subjects to prioritise and how to plan your weeks. This hub collects the guides published on PakLearners in one place.",
      "Start with the guide for the body you are applying to, then read the official advertisement for your post alongside it — the guide explains the method, while the advertisement gives the dates, eligibility and syllabus that apply to you. Turn the guide into a weekly plan and use the MCQ banks, past paper guides and online tests to put each week into practice.",
      "If you are applying to more than one commission, compare their guides: the general-ability subjects overlap, so one well-planned routine can cover several exams, with extra time for each body's province-specific or post-specific topics. Keep your plan realistic: a routine you can follow every week is worth more than an ambitious timetable you abandon after a few days.",
    ],
    howTo: [
      "Open the guide for the commission or exam you are applying to.",
      "Read it together with the official advertisement for your post.",
      "Turn the guide into a weekly plan with subjects and practice sources.",
      "Review your plan every two weeks against your test scores.",
    ],
    faqs: [
      {
        q: "Which guide should I read first?",
        a: "The guide for the commission or exam you are applying to, read together with the official advertisement for your post.",
      },
      {
        q: "Can one plan cover several exams?",
        a: "Often yes, because general-ability subjects overlap. Add time for each exam's specific subjects.",
      },
      {
        q: "Do the guides replace the official advertisement?",
        a: "No. Dates, eligibility and syllabus always come from the official advertisement.",
      },
    ],
  },
  "study-resources/interview-preparation": {
    introTitle: "About Interview Preparation",
    intro: [
      "The interview is the last stage for many government posts, and it rewards preparation as much as the written test does. Panels usually want to see that you understand the post, know your own background well and can discuss current issues calmly and clearly.",
      "Prepare short, honest answers about your education, experience and reasons for applying, and practise saying them aloud. Read about the department you are applying to: what it does, who it serves and recent developments in its area. Keep up with national and provincial current affairs, because many questions start from recent news.",
      "On the day, carry the documents listed in your interview letter, arrive early and dress formally. If you do not know an answer, say so briefly rather than guessing at length. The links on this page cover the current affairs, exam guides and practice tests that support interview preparation. Above all, be polite and concise, and listen to the whole question before you answer.",
    ],
    howTo: [
      "Write short answers about your background and reasons for applying.",
      "Read about the department and post you applied for.",
      "Revise recent national and provincial current affairs.",
      "Practise answering aloud, ideally with a friend asking questions.",
    ],
    faqs: [
      {
        q: "What do interview panels usually ask?",
        a: "Questions about your background and the post you applied for, and about current national and provincial issues.",
      },
      {
        q: "What if I don't know an answer?",
        a: "Say so briefly and honestly instead of guessing at length.",
      },
      {
        q: "Which documents should I take to the interview?",
        a: "The documents listed in your interview letter. Check the letter carefully, because the list varies by post.",
      },
    ],
  },
};

/** Section hubs (/mcqs, /past-papers, /online-tests, /current-affairs, /study-resources). */
export const sectionContent = {
  mcqs: {
    introTitle: "How MCQs on PakLearners Are Organised",
    intro: [
      "PakLearners MCQs are organised two ways. Exam-wise pages group practice by commission or testing body — FPSC, PPSC, KPPSC, ETEA, NTS, SPSC, BPSC, AJKPSC and MOD — and explain which subjects to focus on for each. Subject banks hold the questions themselves: [Pakistan general knowledge MCQs](/category/general-knowledge), Pakistan Studies, Islamic Studies, Everyday Science and more, each with the correct answer under every question.",
      "Start with the exam page for the body you are applying to, then work through the subject banks it points to. Read each set of 20 questions with answers visible, retake it in quiz mode, and keep a list of the questions you miss for weekly revision. When a subject feels solid, add past papers for question style and timed online tests for speed.",
      "Every exam page links to the official website of its commission. Dates, eligibility and syllabus change with each advertisement, so always confirm them there. Each subject bank shows how many questions it holds, so you can plan how many sets to cover each week.",
    ],
    howTo: [
      "Open the exam page for the body you are applying to.",
      "Work through the subject banks it recommends, 20 questions at a time.",
      "Retake each set in quiz mode and list the questions you miss.",
      "Add past papers and timed online tests once a subject feels solid.",
    ],
    faqs: [
      {
        q: "Are PakLearners MCQs free?",
        a: "Yes. All MCQs, answers and online tests on PakLearners are free to use.",
      },
      {
        q: "Are these official commission questions?",
        a: "No. PakLearners is not affiliated with any commission. The MCQs are subject practice questions with answers for competitive exam preparation.",
      },
      {
        q: "How should I practise MCQs?",
        a: "Read a set of 20 with answers, retake it in quiz mode, list your mistakes and revise them weekly.",
      },
    ],
  },
  "past-papers": {
    introTitle: "How to Use Past Papers",
    intro: [
      "Past papers show how a commission actually frames its questions — the subjects it mixes, the difficulty level and the topics that return year after year. This hub lists the past paper pages for each commission and testing body on PakLearners.",
      "Full past paper guides are available for FPSC, PPSC, KPPSC, MOD and AJKPSC; they explain how to break a paper down by subject and how to practise with it. For other bodies, the hubs link to the guides and to answered subject banks while their own collections are prepared.",
      "Use papers in three passes: read a paper once to see what it covers, solve it against a timer, then review every wrong answer and revise those topics in the subject banks before the next paper. Papers published by a commission itself are available on its official website, which each exam page links to. Keep every solved paper with your mistakes marked; solving it again a month later shows whether your weak topics have improved.",
    ],
    howTo: [
      "Open the past paper page for your commission.",
      "Read one paper to see which subjects and topics it covers.",
      "Solve it against a timer, then check every answer.",
      "Revise weak topics in the subject banks before the next paper.",
    ],
    faqs: [
      {
        q: "Which commissions have full past paper guides?",
        a: "FPSC, PPSC, KPPSC, MOD and AJKPSC have full guides. Other hubs link to those guides and to answered subject banks.",
      },
      {
        q: "How many past papers should I solve?",
        a: "Quality matters more than quantity: solve each paper against a timer and review every mistake before moving on.",
      },
      {
        q: "Where can I find official papers?",
        a: "On the commission's official website, linked from each exam page.",
      },
    ],
  },
  "online-tests": {
    introTitle: "How to Use Online Tests",
    intro: [
      "Online tests let you practise MCQs against the clock, which is the skill written tests reward most. This hub lists the tests that are live on PakLearners — the Quiz of the Day, the MOD mock test and the KPPSC post-wise tests — and the exam pages for every commission.",
      "Every subject bank also has a quiz mode, so you can turn any set of 20 questions into a short test. Use quiz mode while you are learning a subject and the full timed tests once you are revising.",
      "Treat each test like the real exam: set a timer, do not check notes, and review every wrong option afterwards. Record your score and the date, and take a similar test a week later. Steady improvement across several weeks is a better sign of readiness than one good score. If you are short of time, even a ten-minute quiz-mode set on a weak subject is better than skipping practice for the day.",
    ],
    howTo: [
      "Pick a live test or a subject bank in quiz mode.",
      "Answer every question against a timer, without notes.",
      "Review each mistake and the correct answer.",
      "Repeat a similar test a week later and compare scores.",
    ],
    faqs: [
      {
        q: "Are PakLearners online tests free?",
        a: "Yes. All online tests, MCQs and answers on PakLearners are free to use.",
      },
      {
        q: "Are these official commission tests?",
        a: "No. They are practice tests to build speed and accuracy; PakLearners is not affiliated with any commission.",
      },
      {
        q: "How often should I take a timed test?",
        a: "Once or twice a week while covering the syllabus, and several times a week in the final month.",
      },
    ],
  },
  "current-affairs": {
    introTitle: "How to Prepare Current Affairs",
    intro: [
      "Current affairs appear in the general-ability part of many written tests, and they are the one area that changes every month. This hub brings together the daily current affairs page, Pakistan and international current affairs, monthly revision and practice MCQs.",
      "The most reliable method is a daily habit: read one newspaper, write the names, offices, figures and places you would expect in an MCQ, and revise your notes every week. At the end of each month, shorten the notes into a one-page summary. Before your exam, revise the last 6 to 12 months of summaries, starting with the most recent.",
      "Test yourself regularly with the current affairs and General Knowledge MCQ banks, and always check the date of a fact before you memorise it — appointments and figures go out of date quickly. If you are preparing for a provincial exam, give your province's news its own heading in your notes, as it is often tested alongside national events.",
    ],
    howTo: [
      "Read the daily current affairs page and keep one-line notes.",
      "Revise your notes weekly and test them with MCQs.",
      "Write a one-page summary at the end of every month.",
      "Before the exam, revise the last 6–12 months of summaries.",
    ],
    faqs: [
      {
        q: "How far back should I revise current affairs?",
        a: "Focus on the last 6 to 12 months before your exam, giving the most recent months the most time.",
      },
      {
        q: "What is the best way to remember current affairs?",
        a: "Short daily notes, a weekly review and a monthly one-page summary, tested regularly with MCQs.",
      },
      {
        q: "Are current affairs MCQs free on PakLearners?",
        a: "Yes. All MCQs, answers and online tests on PakLearners are free to use.",
      },
    ],
  },
  "study-resources": {
    introTitle: "About Study Resources",
    intro: [
      "Study resources on PakLearners support the practice in the MCQ banks, past papers and online tests: how to read a syllabus, how to build notes, exam tips, interview preparation, preparation guides and downloadable books and PDFs.",
      "If you are starting out, begin with the syllabus page to learn how to find and use the official syllabus for your post, then read the preparation guide for your commission. Build short notes for each topic and test them with MCQs. Use the exam tips page as your exam approaches and the interview preparation page if your post has an interview stage.",
      "Free PDF guides — the CSS exam guide, the FPSC MCQs practice guide and the daily current affairs study plan, among others — are listed on the books page for offline study. Everything in this section is free to read and download, and each page links back to the MCQs, past papers or online tests you need next.",
    ],
    howTo: [
      "Read the syllabus page and download your official syllabus.",
      "Open the preparation guide for your commission.",
      "Build short notes and test them with MCQs.",
      "Use exam tips and interview preparation as your test date approaches.",
    ],
    faqs: [
      {
        q: "Where should a beginner start?",
        a: "With the syllabus page and the preparation guide for your commission, then the subject MCQ banks.",
      },
      {
        q: "Are the PDF guides free?",
        a: "Yes. The PDF guides on PakLearners are free to download.",
      },
      {
        q: "Do these resources replace the official advertisement?",
        a: "No. Dates, eligibility and syllabus always come from the official advertisement for your post.",
      },
    ],
  },
};

/**
 * <title> text (without " | PakLearners") for generic exam hubs: "<Exam> <Type>: <benefit>", 45–60 chars in full.
 */
export const hubSeoTitles = {
  ...Object.fromEntries(
    ["ppsc", "etea", "nts", "spsc", "bpsc"].map((s) => [`mcqs/${s}`, `${NAMES[s]} MCQs: Subject-Wise Practice with Answers`])
  ),
  ...Object.fromEntries(
    ["fpsc", "ppsc", "etea", "nts", "spsc", "bpsc", "ajkpsc"].map((s) => [
      `online-tests/${s}`,
      `${NAMES[s]} Online Test: Free Timed Practice MCQs`,
    ])
  ),
};

export function getHubContent(kind, slug) {
  return hubContent[`${kind}/${slug}`] || {};
}

export function getSectionContent(slug) {
  return sectionContent[slug] || {};
}
