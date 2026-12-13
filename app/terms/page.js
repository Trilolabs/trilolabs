import Crumbs from "../components/Crumbs";
import JsonLd from "../components/JsonLd";
import PageEnd from "../components/PageEnd";
import PageHero from "../components/PageHero";
import { COMPANY, MAIL } from "../content";
import { breadcrumbJsonLd, pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "Terms of Use for the Trilolabs Website and How to Contact Us",
  description:
    "Terms for using the Trilolabs marketing site, including what these pages are for and how to reach TRILOLABS TECHNOLOGIES LLP with a question about them.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <main id="main">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms", path: "/terms" },
        ])}
      />
      <PageHero
        title="Terms"
        support="How this marketing site may be used."
      />
      <Crumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Terms", path: "/terms" },
        ]}
      />

      <article className="legal wrap">
        <p>
          This site is published by {COMPANY.legalName}, {COMPANY.address}.
        </p>
        <h2>Site use</h2>
        <p>
          The pages describe Trilolabs services and shipped work. They are not a
          contract, quote, or service-level agreement. Engagements are agreed in
          writing after a conversation.
        </p>
        <h2>Case studies</h2>
        <p>
          Named work is limited to Humana, Neurasix, and Outroom. Do not treat
          marketing copy as a performance guarantee.
        </p>
        <h2>Contact</h2>
        <p>
          Questions: <a href={MAIL}>info@trilolabs.com</a>.
        </p>
      </article>

      <PageEnd />
    </main>
  );
}
