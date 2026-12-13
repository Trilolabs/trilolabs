import { notFound } from "next/navigation";

import Crumbs from "../../components/Crumbs";
import JsonLd from "../../components/JsonLd";
import PageEnd from "../../components/PageEnd";
import RelatedLinks from "../../components/RelatedLinks";
import SectionBadgeMark from "../../components/SectionBadgeMark";
import { BOOK, CASES, WORK } from "../../content";
import { breadcrumbJsonLd, caseJsonLd, pageMetadata } from "../../seo";

const CASE_META = {
  humana: {
    title: "Humana Case Study: Fax Document Entity Recognition",
    description:
      "How Trilolabs used vision-language models to extract entities from faxed clinical documents, with low-confidence fields routed to a person for review.",
  },
  neurasix: {
    title: "Neurasix Case Study: BFSI AI Product Built by Trilolabs",
    description:
      "How Trilolabs builds and runs Neurasix, an agentic AI product for BFSI finance and compliance teams, with cited answers the team can check before use.",
  },
  outroom: {
    title: "Outroom Case Study: Event Ticketing Built by Trilolabs",
    description:
      "How Trilolabs built Outroom, our event platform for publishing events, selling tickets, managing guests, and running door check-in from one product we run.",
  },
};

const CASE_RELATED = {
  humana: [
    { href: "/blog/how-ai-automation-saves-time", label: "How AI automation saves time" },
    { href: "/case-studies/neurasix", label: "Neurasix case study" },
    { href: "/case-studies/outroom", label: "Outroom case study" },
  ],
  neurasix: [
    { href: "/blog/real-roi-behind-ai-automation", label: "The real ROI behind AI automation" },
    { href: "/case-studies/humana", label: "Humana case study" },
    { href: "/case-studies/outroom", label: "Outroom case study" },
  ],
  outroom: [
    { href: "/blog/what-businesses-get-wrong-about-ai", label: "What businesses get wrong about AI tools" },
    { href: "/case-studies/humana", label: "Humana case study" },
    { href: "/case-studies/neurasix", label: "Neurasix case study" },
  ],
};

export const dynamicParams = false;

export function generateStaticParams() {
  return WORK.cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = CASES[slug];
  const meta = CASE_META[slug];
  if (!item || !meta) notFound();
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: `/case-studies/${item.slug}`,
    image: item.image,
    imageAlt: item.imageAlt,
    type: "article",
  });
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const item = CASES[slug];
  if (!item) notFound();

  const path = `/case-studies/${item.slug}`;

  return (
    <main id="main">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Case studies", path: "/case-studies" },
          { name: item.name, path },
        ])}
      />
      <JsonLd
        data={caseJsonLd({
          name: `${item.name} case study`,
          description: item.summary,
          path,
          image: item.image,
        })}
      />
      <section className="case-detail-hero wrap" aria-label={item.name}>
        <Crumbs
          className="crumbs"
          items={[
            { name: "Home", path: "/" },
            { name: "Case studies", path: "/case-studies" },
            { name: item.name, path },
          ]}
        />
        <p className="case-detail-hero__num">
          {item.num} / {String(WORK.cases.length).padStart(2, "0")}
        </p>
        <h1 className="case-detail-hero__title">{item.name} case study</h1>
        <p className="case-detail-hero__summary">{item.summary}</p>
        {item.externalUrl ? (
          <p className="case-detail-hero__link">
            <a
              href={item.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit {item.name}
              <span aria-hidden="true"> →</span>
            </a>
          </p>
        ) : null}
        <p className="case-detail-hero__metric">
          <span className="case-detail-hero__metric-value">{item.metric}</span>
          <span className="case-detail-hero__metric-label">
            {item.metricLabel}
          </span>
        </p>
        {item.image ? (
          <div className="case-detail-hero__media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image}
              alt={item.imageAlt}
              width={1200}
              height={800}
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>
        ) : null}
      </section>

      <section className="case-block wrap" aria-label="Challenge">
        <p className="badge">
          <SectionBadgeMark />
          The Challenge
        </p>
        <h2 className="display-title">{item.challenge.title}</h2>
        <p className="case-block__body">{item.challenge.body}</p>
      </section>

      <section className="case-block wrap" aria-label="Strategy">
        <p className="badge">
          <SectionBadgeMark />
          Our Strategy
        </p>
        <h2 className="display-title">{item.strategy.title}</h2>
        <p className="case-block__body">{item.strategy.body}</p>
      </section>

      <section className="case-results wrap" aria-label="Results">
        <header className="block-head">
          <p className="badge">
            <SectionBadgeMark />
            The Results
          </p>
          <h2 className="display-title">What changed after launch.</h2>
        </header>
        <ul className="case-results__grid">
          {item.results.map((result) => (
            <li key={result.label}>
              <p className="case-results__metric">{result.metric}</p>
              <p className="case-results__label">{result.label}</p>
              <p className="case-results__note">{result.note}</p>
            </li>
          ))}
        </ul>
        <RelatedLinks title="Related work" links={CASE_RELATED[item.slug]} />
        <a className="btn btn--pill" href={BOOK}>
          Book a Demo
        </a>
      </section>

      <PageEnd />
    </main>
  );
}
