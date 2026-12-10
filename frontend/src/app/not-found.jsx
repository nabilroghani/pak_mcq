import SiteShell from "./(site)/SiteShell";
import NotFoundContent from "@/Components/NotFoundContent";

/** Unmatched URLs (outside any route) — same shell as the site so visitors can navigate on. */
export const metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundContent />
    </SiteShell>
  );
}
