import type { Metadata } from "next";
import { PILLARS, ADR_STAGES, GROUP, SITE } from "./site";
import { toDialable } from "./utils";

/**
 * Canonical origin. Set NEXT_PUBLIC_SITE_URL in production.
 * TODO(client): confirm the real domain (assumed from the email address).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.jayceelawchamber.com").replace(/\/$/, "");

export const abs = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const LOGO_URL = abs("/images/logo/jay-cee-law-chamber-logo.png");
export const OG_DEFAULT = abs("/og-image.jpg");

export const BRAND = "Jay-Cee Law Chamber";

type PageMeta = {
  /** Full <title>. Pass `absolute` to skip the "| Jay-Cee Law Chamber" template. */
  title: string;
  absolute?: boolean;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
  noindex?: boolean;
};

/** One place that guarantees every page gets canonical + OG + Twitter metadata. */
export function pageMetadata({
  title,
  absolute,
  description,
  path,
  image = OG_DEFAULT,
  type = "website",
  publishedTime,
  modifiedTime,
  keywords,
  noindex,
}: PageMeta): Metadata {
  const fullTitle = absolute ? title : `${title} | ${BRAND}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      type,
      locale: "en_PK",
      siteName: BRAND,
      url: abs(path),
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      ...(type === "article" ? { publishedTime, modifiedTime, authors: [BRAND] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

/* ───────────────────────── JSON-LD builders ───────────────────────── */

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function legalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LegalService", "LocalBusiness"],
    "@id": ORG_ID,
    name: BRAND,
    alternateName: "Jay-Cee Law",
    url: SITE_URL,
    logo: LOGO_URL,
    image: [OG_DEFAULT, LOGO_URL],
    description:
      "Law chamber in DHA Phase 6, Lahore offering litigation (civil, commercial, criminal, corporate, family and banking law) and Alternative Dispute Resolution (negotiation, mediation, arbitration and reconciliation).",
    telephone: SITE.phones.map(toDialable),
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plaza 112, 4th Floor, CCA1, Phase 6, DHA",
      addressLocality: "Lahore",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    parentOrganization: {
      "@type": "Organization",
      name: GROUP.name,
      url: GROUP.url,
      sameAs: [GROUP.instagram],
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery)}`,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Lahore" },
      { "@type": "Country", name: "Pakistan" },
    ],
    knowsAbout: [
      "Civil litigation",
      "Commercial litigation",
      "Criminal defence",
      "Corporate law",
      "Family law",
      "Banking law",
      "Mediation",
      "Arbitration",
      "Alternative dispute resolution",
    ],
    contactPoint: SITE.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: toDialable(p),
      contactType: "customer service",
      areaServed: "PK",
      availableLanguage: ["English", "Urdu"],
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Legal services",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Litigation Services",
          itemListElement: PILLARS.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: p.title } })),
        },
        {
          "@type": "OfferCatalog",
          name: "ADR Services",
          itemListElement: ADR_STAGES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
        },
      ],
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: BRAND,
    inLanguage: "en-PK",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqSchema(faqs: readonly { q: string; a: string }[]) {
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

export function serviceSchema(opts: { name: string; description: string; path: string; offers: readonly string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    provider: { "@id": ORG_ID },
    areaServed: [{ "@type": "City", name: "Lahore" }, { "@type": "Country", name: "Pakistan" }],
    serviceType: opts.name,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: opts.name,
      itemListElement: opts.offers.map((o) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: o } })),
    },
  };
}

export function articleSchema(p: {
  title: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
  dateModified: string;
  keywords: readonly string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    image: [p.image],
    datePublished: p.datePublished,
    dateModified: p.dateModified,
    inLanguage: "en-PK",
    keywords: p.keywords.join(", "),
    mainEntityOfPage: { "@type": "WebPage", "@id": abs(p.path) },
    author: { "@type": "Organization", name: BRAND, url: SITE_URL },
    publisher: { "@type": "Organization", "@id": ORG_ID, name: BRAND, logo: { "@type": "ImageObject", url: LOGO_URL } },
  };
}
