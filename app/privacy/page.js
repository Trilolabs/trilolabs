import Crumbs from "../components/Crumbs";
import JsonLd from "../components/JsonLd";
import PageEnd from "../components/PageEnd";
import PageHero from "../components/PageHero";
import { COMPANY, MAIL } from "../content";
import { breadcrumbJsonLd, pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "Privacy Policy for the Trilolabs Marketing Website",
  description:
    "How TRILOLABS TECHNOLOGIES LLP handles information on trilolabs.com, what the booking form does on your device, and what this marketing site does not store.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main id="main">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ])}
      />
      <PageHero
        title="Privacy"
        support="What this site collects, and what it does not."
      />
      <Crumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ]}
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
