import { notFound } from "next/navigation";

import Crumbs from "../../components/Crumbs";
import JsonLd from "../../components/JsonLd";
import PageEnd from "../../components/PageEnd";
import RelatedLinks from "../../components/RelatedLinks";
import { BLOG, BOOK } from "../../content";
import { articleJsonLd, breadcrumbJsonLd, pageMetadata } from "../../seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG.posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = BLOG.posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return pageMetadata({
    title: `${post.title} | Trilolabs`,
    description: post.description || post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = BLOG.posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;

  return (
    <main id="main">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Articles", path: "/blog" },
          { name: post.title, path },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          headline: post.title,
          description: post.description || post.excerpt,
          path,
        })}
      />
      <article className="article wrap">
        <Crumbs
          className="crumbs"
          items={[
            { name: "Home", path: "/" },
            { name: "Articles", path: "/blog" },
            { name: post.title, path },
          ]}
        />
        <header className="article__header">
          <div className="article__meta">
            <span className="blog-card__tag">{post.tag}</span>
            <span>{post.readTime}</span>
            <span>By Trilolabs</span>
          </div>
          <h1 className="article__title">{post.title}</h1>
          <p className="article__excerpt">{post.excerpt}</p>
        </header>

        <div className="article__body">
          {post.body.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>

        <RelatedLinks title="Related reading" links={post.related} />

        <a className="btn btn--pill" href={BOOK}>
          Book a Demo
        </a>
      </article>

      <PageEnd />
    </main>
  );
}
