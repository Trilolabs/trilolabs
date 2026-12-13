import PageEnd from "../components/PageEnd";
import PageHero from "../components/PageHero";
import { COMPANY, MAIL } from "../content";

export const metadata = {
  title: "Terms",
  description: "Terms for using the Trilolabs marketing site.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main id="main">
      <PageHero
        title="Terms"
        support="How this marketing site may be used."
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
