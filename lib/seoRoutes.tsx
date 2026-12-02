import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTradeBySlug } from "@/data/trades";
import { getCompetitorBySlug } from "@/data/competitors";
import { SITE_URL } from "@/lib/constants";
import TradeLandingTemplate from "@/components/seo/TradeLandingTemplate";
import CompetitorLandingTemplate from "@/components/seo/CompetitorLandingTemplate";

export function buildTradeMetadata(slug: string): Metadata {
  const trade = getTradeBySlug(slug);
  if (!trade) return {};
  return {
    title: trade.seoTitle,
    description: trade.seoDescription,
    keywords: trade.keywords,
    alternates: { canonical: `${SITE_URL}/${trade.slug}` },
    openGraph: {
      title: trade.seoTitle,
      description: trade.seoDescription,
      url: `${SITE_URL}/${trade.slug}`,
    },
  };
}

export function renderTradePage(slug: string) {
  const trade = getTradeBySlug(slug);
  if (!trade) notFound();
  return <TradeLandingTemplate trade={trade} />;
}

export function buildCompetitorMetadata(slug: string): Metadata {
  const comp = getCompetitorBySlug(slug);
  if (!comp) return {};
  return {
    title: comp.seoTitle,
    description: comp.seoDescription,
    keywords: comp.keywords,
    alternates: { canonical: `${SITE_URL}/${comp.slug}` },
    openGraph: {
      title: comp.seoTitle,
      description: comp.seoDescription,
      url: `${SITE_URL}/${comp.slug}`,
    },
  };
}

export function renderCompetitorPage(slug: string) {
  const comp = getCompetitorBySlug(slug);
  if (!comp) notFound();
  return <CompetitorLandingTemplate comp={comp} />;
}
