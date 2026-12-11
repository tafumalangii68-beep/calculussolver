import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "./site-config";

interface PageMeta {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is instead of applying the "| Calculus Solver" template. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  noIndex?: boolean;
  /** The page's own illustration, used as its share image instead of the site-wide one. */
  image?: { src: string; width: number; height: number; alt: string };
}

/**
 * The site-wide share image (app/opengraph-image.png). A page that sets its own `openGraph`
 * replaces the inherited one, so every page lists the image explicitly.
 */
const SHARE_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Calculus Solver: step-by-step derivatives, integrals and limits, shown beside a curve with a tangent line and the shaded area under it",
};

export function buildMetadata({ title, description, path, absoluteTitle, type = "website", noIndex, image }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  const shareImage = image ? { url: image.src, width: image.width, height: image.height, alt: image.alt } : SHARE_IMAGE;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [shareImage] },
  };
}

// ---------- structured data ----------

export type JsonLdObject = Record<string, unknown>;

export function breadcrumbLd(items: { name: string; path: string }[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** An illustration as a schema.org ImageObject (absolute URL with its pixel size). */
function imageObject(image?: { src: string; width: number; height: number; caption?: string }) {
  return image ? { image: { "@type": "ImageObject", url: absoluteUrl(image.src), width: image.width, height: image.height, ...(image.caption ? { caption: image.caption } : {}) } } : {};
}

type LdImage = { src: string; width: number; height: number; caption?: string };

export function webApplicationLd(name: string, path: string, description: string, image?: LdImage): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    url: absoluteUrl(path),
    description,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any (runs in a web browser)",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    inLanguage: siteConfig.language,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    ...imageObject(image),
  };
}

export function webPageLd(name: string, path: string, description: string): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    url: absoluteUrl(path),
    description,
    inLanguage: siteConfig.language,
    isPartOf: { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
  };
}

export function articleLd(headline: string, path: string, description: string, published: string = siteConfig.contentUpdated, image?: LdImage): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    datePublished: published,
    dateModified: published > siteConfig.contentUpdated ? published : siteConfig.contentUpdated,
    inLanguage: siteConfig.language,
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    publisher: PUBLISHER,
    ...imageObject(image),
  };
}

/**
 * Review markup for the reviews page. Built only from approved reviews that are visible on
 * the page, so the rating and count always match what visitors can read.
 */
export function reviewsLd(
  summary: { count: number; average: number },
  reviews: { name: string; rating: number; message: string; createdAt: string }[],
): JsonLdObject {
  return {
    ...webApplicationLd(siteConfig.name, "/", siteConfig.description),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: Number(summary.average.toFixed(1)),
      reviewCount: summary.count,
      bestRating: 5,
      worstRating: 1,
    },
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      datePublished: r.createdAt.slice(0, 10),
      reviewBody: r.message,
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 },
    })),
  };
}

/** The site as an organization, with its logo and public contact address. */
const PUBLISHER = {
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png"), width: 512, height: 512 },
};

export function organizationLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    ...PUBLISHER,
    description: siteConfig.description,
    ...(siteConfig.contactEmail
      ? { email: siteConfig.contactEmail, contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: siteConfig.contactEmail, url: absoluteUrl("/contact") } }
      : {}),
  };
}

export function websiteLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
  };
}
