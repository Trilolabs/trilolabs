import PageEnd from "../components/PageEnd";
import PageHero from "../components/PageHero";
import { COMPANY, MAIL } from "../content";

export const metadata = {
  title: "Privacy",
  description:
    "How TRILOLABS TECHNOLOGIES LLP handles information on trilolabs.com.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main id="main">
      <PageHero
        title="Privacy"
        support="What this site collects, and what it does not."
      />

      <article className="legal wrap">
        <p>
          {COMPANY.legalName} operates this marketing site. Contact:{" "}
          <a href={MAIL}>info@trilolabs.com</a>. Registered address:{" "}
          {COMPANY.address}.
        </p>
        <h2>What we collect</h2>
        <p>
          The book-a-call form prepares an email on your device. It does not
          submit your name, email, or message to a Trilolabs server.
        </p>
        <p>
          The site loads Google Analytics so we can see aggregate traffic. That
          service may set cookies according to Google’s own policy.
        </p>
        <h2>What we do not do</h2>
        <p>
          We do not sell personal data collected through this site. We do not
          run accounts, checkout, or a logged-in product here.
        </p>
        <h2>Questions</h2>
        <p>
          Write to <a href={MAIL}>info@trilolabs.com</a> if you want a detail
          about this page corrected.
        </p>
      </article>

      <PageEnd />
    </main>
  );
}
