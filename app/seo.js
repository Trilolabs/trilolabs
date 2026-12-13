import { SITE_URL } from "./site";

export const CONTENT_UPDATED = "2026-12-13";

const DEFAULT_IMAGE = {
  url: "/brand/og-share.png",
  width: 1200,
  height: 630,
  alt: "Trilolabs",
};

export function absoluteUrl(path = "/") {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_IMAGE.url,
  imageAlt = DEFAULT_IMAGE.alt,
  type = "website",
}) {
  const url = absoluteUrl(path);
  const images = [
    {
      url: image,
      width: 1200,
      height: image.endsWith(".png") ? 630 : 800,
      alt: imageAlt,
    },
  ];

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_US",
      siteName: "Trilolabs",
      url,
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleJsonLd({
  headline,
  description,
  path,
  image = DEFAULT_IMAGE.url,
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    image: absoluteUrl(image),
    mainEntityOfPage: absoluteUrl(path),
    author: {
      "@type": "Organization",
      name: "Trilolabs",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "TRILOLABS TECHNOLOGIES LLP",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/brand/logo.svg"),
      },
    },
  };
}

export function caseJsonLd({ name, description, path, image }) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name,
    description,
    url: absoluteUrl(path),
    image: absoluteUrl(image),
    creator: {
      "@type": "Organization",
      name: "Trilolabs",
      url: SITE_URL,
    },
  };
}
