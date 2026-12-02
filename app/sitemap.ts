import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { TOOLS_REGISTRY } from "@/data/tools";
import { TRADES_REGISTRY } from "@/data/trades";
import { CITIES_REGISTRY } from "@/data/cities";
import { COMPETITORS_REGISTRY } from "@/data/competitors";
import { GUIDES_REGISTRY } from "@/data/guides";
import { HSN_ENTRIES } from "@/data/hsnCodes";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/maligai-kadai-billing-app`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/kirana-billing-app`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/hardware`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/demo`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/tools`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/guides`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/hsn-code`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.1 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.1 },
    { url: `${SITE_URL}/account-deletion`, lastModified: now, changeFrequency: "yearly", priority: 0.1 },
  ];

  const toolRoutes: MetadataRoute.Sitemap = TOOLS_REGISTRY.map((t) => ({
    url: `${SITE_URL}/tools/${t.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const tradeRoutes: MetadataRoute.Sitemap = TRADES_REGISTRY.map((t) => ({
    url: `${SITE_URL}/${t.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const competitorRoutes: MetadataRoute.Sitemap = COMPETITORS_REGISTRY.map((c) => ({
    url: `${SITE_URL}/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const cityRoutes: MetadataRoute.Sitemap = CITIES_REGISTRY.map((c) => ({
    url: `${SITE_URL}/billing-software/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const guideRoutes: MetadataRoute.Sitemap = GUIDES_REGISTRY.map((g) => ({
    url: `${SITE_URL}/guides/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const hsnRoutes: MetadataRoute.Sitemap = HSN_ENTRIES.map((h) => ({
    url: `${SITE_URL}/hsn-code/${h.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...tradeRoutes,
    ...competitorRoutes,
    ...toolRoutes,
    ...cityRoutes,
    ...guideRoutes,
    ...hsnRoutes,
  ];
}
