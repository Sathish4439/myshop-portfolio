import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTradeBySlug } from "@/data/trades";
import { getCompetitorBySlug } from "@/data/competitors";
import { DEFAULT_OG_IMAGES, SITE_URL } from "@/lib/constants";
import TradeLandingTemplate from "@/components/seo/TradeLandingTemplate";
import CompetitorLandingTemplate from "@/components/seo/CompetitorLandingTemplate";

function buildCanonicalOgMetadata(opts: {
  title: string;
  description: string;
  keywords: string[];
  url: string;
}): Metadata {
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical: opts.url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: opts.url,
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: DEFAULT_OG_IMAGES.map((img) => img.url),
    },
  };
}

export function buildTradeMetadata(slug: string): Metadata {
  const trade = getTradeBySlug(slug);
  if (!trade) return {};
  return buildCanonicalOgMetadata({
    title: trade.seoTitle,
    description: trade.seoDescription,
    keywords: trade.keywords,
    url: `${SITE_URL}/${trade.slug}`,
  });
}

export function renderTradePage(slug: string) {
  const trade = getTradeBySlug(slug);
  if (!trade) notFound();
  return <TradeLandingTemplate trade={trade} />;
}

export function buildCompetitorMetadata(slug: string): Metadata {
  const comp = getCompetitorBySlug(slug);
  if (!comp) return {};
  return buildCanonicalOgMetadata({
    title: comp.seoTitle,
    description: comp.seoDescription,
    keywords: comp.keywords,
    url: `${SITE_URL}/${comp.slug}`,
  });
}

export function renderCompetitorPage(slug: string) {
  const comp = getCompetitorBySlug(slug);
  if (!comp) notFound();
  return <CompetitorLandingTemplate comp={comp} />;
}
