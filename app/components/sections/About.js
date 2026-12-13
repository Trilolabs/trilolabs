import SectionBadgeMark from "../SectionBadgeMark";
import { ABOUT } from "../../content";

export default function About() {
  return (
    <section className="about" id={ABOUT.id} aria-label="About">
      <div className="about__inner wrap">
        <header className="about__head reveal">
          <div className="about__head-copy">
            <p className="badge">
              <SectionBadgeMark />
              {ABOUT.kicker}
            </p>
            <h2 className="display-title about__title">{ABOUT.title}</h2>
          </div>
          <a className="btn btn--pill about__cta" href={ABOUT.cta.href}>
            {ABOUT.cta.label}
          </a>
        </header>

        <div className="about__panel reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ABOUT.panel}
            alt={ABOUT.panelAlt}
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
          />
          <div className="about__panel-stat">
            <p className="about__panel-label">{ABOUT.panelProof.label}</p>
            <p className="about__panel-value about__panel-value--proof">
              {ABOUT.panelProof.value}
            </p>
            <p className="about__panel-desc">{ABOUT.panelProof.description}</p>
          </div>
        </div>

        <div className="about__lower reveal">
          <p className="about__body">{ABOUT.body}</p>
          <ul className="about__stats" aria-label="Shipped work">
            {ABOUT.proofs.map((proof) => (
              <li className="about-stat" key={proof.href}>
                <p className="about-stat__label">{proof.detail}</p>
                <p className="about-stat__value">
                  <a href={proof.href}>{proof.label}</a>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
