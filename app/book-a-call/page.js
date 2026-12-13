import BookCallForm from "../components/BookCallForm";
import BrandMarquee from "../components/BrandMarquee";
import Crumbs from "../components/Crumbs";
import JsonLd from "../components/JsonLd";
import PageEnd from "../components/PageEnd";
import PageHero from "../components/PageHero";
import { BOOK_CALL } from "../content";
import { breadcrumbJsonLd, pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "Book a Call About AI Automation for Your Team | Trilolabs",
  description:
    "Book a call with Trilolabs to talk through where automation fits your business. Scope is agreed on the call and confirmed in writing before work starts.",
  path: "/book-a-call",
});

export default function BookACallPage() {
  return (
    <main id="main">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Book a call", path: "/book-a-call" },
        ])}
      />
      <PageHero
        title={BOOK_CALL.title}
        support={BOOK_CALL.support}
        showWave
      />
      <Crumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Book a call", path: "/book-a-call" },
        ]}
      />

      <section className="book wrap" aria-label="Book a call form">
        <BookCallForm />
        <BrandMarquee className="book__brands" />
      </section>

      <PageEnd />
    </main>
  );
}
