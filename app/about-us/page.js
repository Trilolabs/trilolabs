import PageEnd from "../components/PageEnd";
import SectionBadgeMark from "../components/SectionBadgeMark";
import PageHero from "../components/PageHero";
import { ABOUT_PAGE } from "../content";

export const metadata = {
  title: "About us",
  description: ABOUT_PAGE.whoWeAre.body,
  alternates: { canonical: "/about-us" },
};

export default function AboutUsPage() {
  const { hero, whoWeAre, proofs } = ABOUT_PAGE;

  return (
    <main id="main">
      <PageHero
        title={hero.title}
        support={hero.support}
        countBadge={hero.countBadge}
        showBrands
      />

      <section className="who wrap" id="about" aria-label="Who we are">
        <div className="who__copy reveal">
          <p className="badge">
            <SectionBadgeMark />
            {whoWeAre.kicker}
          </p>
          <h2 className="display-title">{whoWeAre.title}</h2>
          <p className="who__body">{whoWeAre.body}</p>
        </div>

        <ul className="who__metrics" aria-label="Shipped work">
          {proofs.map((proof) => (
            <li className="about-stat reveal" key={proof.href}>
              <p className="about-stat__label">
                <a href={proof.href}>{proof.label}</a>
              </p>
              <p className="about-stat__desc">{proof.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <PageEnd />
    </main>
  );
}
