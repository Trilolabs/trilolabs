import Crumbs from "../components/Crumbs";
import JsonLd from "../components/JsonLd";
import PageEnd from "../components/PageEnd";
import PageHero from "../components/PageHero";
import Work from "../components/sections/Work";
import { WORK } from "../content";
import { breadcrumbJsonLd, pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "AI Automation Case Studies: Humana, Neurasix, Outroom",
  description:
    "See the Trilolabs work we can show: Humana document intelligence, the Neurasix BFSI product, and Outroom, the event ticketing platform we own and run.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <main id="main">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Case studies", path: "/case-studies" },
        ])}
      />
      <PageHero
        title="Case Studies"
        support="Humana, Neurasix, and Outroom — the work we can show."
        countBadge={`0${WORK.cases.length}`}
      />
      <Crumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Case studies", path: "/case-studies" },
        ]}
      />
      <Work cases={WORK.cases} showViewAll={false} showHead={false} />
      <PageEnd />
    </main>
  );
}
