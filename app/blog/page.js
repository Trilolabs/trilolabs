import Crumbs from "../components/Crumbs";
import JsonLd from "../components/JsonLd";
import PageEnd from "../components/PageEnd";
import PageHero from "../components/PageHero";
import { BLOG } from "../content";
import { breadcrumbJsonLd, pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "AI Automation Articles for Business Owners | Trilolabs",
  description:
    "Practical articles on AI automation for founders and operators: where the hours go, when a workflow is ready, and how the first build gets scoped with the team.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <main id="main">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Articles", path: "/blog" },
        ])}
      />
      <PageHero
        title={BLOG.title}
        support={BLOG.support}
        countBadge={`0${BLOG.posts.length}`}
      />
      <Crumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Articles", path: "/blog" },
        ]}
      />

      <section className="blog-grid wrap" aria-label="Articles">
        <ul className="blog-cards">
          {BLOG.posts.map((post) => (
            <li key={post.slug}>
              <a className="blog-card reveal" href={`/blog/${post.slug}`}>
                <div className="blog-card__meta">
                  <span className="blog-card__tag">{post.tag}</span>
                  <span>{post.readTime}</span>
                  <span>Trilolabs</span>
                </div>
                <h2 className="blog-card__title">{post.title}</h2>
                <p className="blog-card__excerpt">{post.excerpt}</p>
                <span className="blog-card__more">
                  Read article
                  <span aria-hidden="true"> →</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <PageEnd />
    </main>
  );
}
