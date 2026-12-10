import SectionHub from "./SectionHub";
import { siteSections } from "../data/siteStructure";
import { getSectionContent } from "../data/hubContent";

export { default as GovernmentExams } from "@/Components/GovernmentExamsPillar";

const hub = (slug) => <SectionHub section={siteSections[slug]} content={getSectionContent(slug)} />;

export const McqsHub = () => hub("mcqs");
export const OnlineTestsHub = () => hub("online-tests");
export const PastPapersHub = () => hub("past-papers");
export const CurrentAffairsHub = () => hub("current-affairs");
export const StudyResourcesHub = () => hub("study-resources");
