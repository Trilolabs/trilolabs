import PageEnd from "../components/PageEnd";
import PageHero from "../components/PageHero";
import Work from "../components/sections/Work";
import { WORK } from "../content";

export const metadata = {
  title: "Case Studies",
  description: WORK.title,
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <main id="main">
      <PageHero
        title="Case Studies"
        support="Humana, Neurasix, and Outroom — the work we can show."
        countBadge={`0${WORK.cases.length}`}
      />
      <Work cases={WORK.cases} showViewAll={false} showHead={false} />
      <PageEnd />
    </main>
  );
}
