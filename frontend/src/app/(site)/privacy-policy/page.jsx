import BreadcrumbSchema from "@/seo/BreadcrumbSchema";
import PrivacyPolicy from "@/views/PrivacyPolicy";
import { buildPageMetadata } from "@/seo/buildPageMetadata";

export const metadata = buildPageMetadata({
  title: "Privacy Policy – How We Use Your Data",
  description:
    "Read the PakLearners privacy policy — how we collect, use and protect your information when you use our exam preparation platform.",
  path: "/privacy-policy",
});

export default function Page() {
  return (
    <>
      <BreadcrumbSchema id="privacy" trail={[{ name: "Privacy Policy", path: "/privacy-policy" }]} />
      <PrivacyPolicy />
    </>
  );
}
