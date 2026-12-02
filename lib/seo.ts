import type { Metadata } from "next";
import {
  DEFAULT_OG_IMAGES,
  SITE_URL,
  PLAY_STORE_URL,
  PORTFOLIO_URL,
  SUPPORT_EMAIL,
} from "./constants";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqEntry {
  q: string;
  a: string;
}

/** Builds Schema.org BreadcrumbList JSON-LD object. */
export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${SITE_URL}${item.path}`,
    })),
  };
}

/** Builds Schema.org FAQPage JSON-LD object. */
export function buildFaqSchema(faqs: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

/** Builds Schema.org WebApplication JSON-LD object for free browser tools. */
export function buildWebAppSchema(params: {
  name: string;
  description: string;
  path: string;
  category?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: params.name,
    description: params.description,
    url: `${SITE_URL}${params.path}`,
    applicationCategory: params.category ?? "BusinessApplication",
    operatingSystem: "Any (Web Browser)",
    browserRequirements: "Requires JavaScript",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    provider: {
      "@type": "Organization",
      name: "MyShop POS",
      url: SITE_URL,
      email: SUPPORT_EMAIL,
    },
  };
}

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  images?: typeof DEFAULT_OG_IMAGES;
  robots?: Metadata["robots"];
}

/** Builds complete Next.js metadata with aligned canonical, Open Graph, and Twitter Card tags. */
export function buildPageMetadata(opts: PageMetadataOptions): Metadata {
  const canonicalUrl = opts.path === "/" ? SITE_URL : `${SITE_URL}${opts.path}`;
  const ogImages = opts.images ?? DEFAULT_OG_IMAGES;
  return {
    title: opts.title,
    description: opts.description,
    ...(opts.keywords ? { keywords: opts.keywords } : {}),
    ...(opts.robots ? { robots: opts.robots } : {}),
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: opts.type ?? "website",
      locale: "en_IN",
      siteName: "MyShop POS",
      title: opts.title,
      description: opts.description,
      url: canonicalUrl,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: ogImages.map((img) => img.url),
    },
  };
}

/** Builds Schema.org Article JSON-LD object for shopkeeper guides and comparisons. */
export function buildArticleSchema(params: {
  headline: string;
  description: string;
  path: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.headline,
    description: params.description,
    mainEntityOfPage: `${SITE_URL}${params.path}`,
    dateModified: params.dateModified ?? "2026-12-03",
    author: {
      "@type": "Organization",
      name: "MyShop POS Team",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "MyShop POS",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/app-logo.png`,
      },
    },
    about: {
      "@type": "SoftwareApplication",
      name: "MyShop - Grocery Billing & POS",
      downloadUrl: PLAY_STORE_URL,
      author: {
        "@type": "Person",
        name: "Sathish G",
        url: PORTFOLIO_URL,
      },
    },
  };
}
