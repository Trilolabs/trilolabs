import PageEnd from "./components/PageEnd";
import { BOOK, COMPANY } from "./content";

export const metadata = {
  title: "Page not found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <>
      <main id="main" className="not-found wrap">
        <p className="not-found__kicker">404</p>
        <h1 className="display-title">This page is not on the site.</h1>
        <p className="not-found__body">
          The link may be old, or the address was typed wrong. Start from home,
          or book a call if you were trying to reach us.
        </p>
        <p className="not-found__legal">
          {COMPANY.legalName}
          <br />
          {COMPANY.address}
        </p>
        <div className="not-found__actions">
          <a className="btn btn--pill" href="/">
            Back to home
          </a>
          <a className="btn btn--ghost-pill" href={BOOK}>
            Book a call
          </a>
        </div>
      </main>
      <PageEnd />
    </>
  );
}
