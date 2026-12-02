import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Download } from "lucide-react";
import { GUIDES_REGISTRY, getGuideBySlug } from "@/data/guides";
import { PLAY_STORE_URL, SITE_URL } from "@/lib/constants";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from "@/lib/seo";

interface GuideDetailProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES_REGISTRY.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: GuideDetailProps): Metadata {
  const g = getGuideBySlug(params.slug);
  if (!g) return {};
  return buildPageMetadata({
    title: g.seoTitle,
    description: g.seoDescription,
    path: `/guides/${g.slug}`,
    type: "article",
  });
}

export default function GuideDetailPage({ params }: GuideDetailProps) {
  const g = getGuideBySlug(params.slug);
  if (!g) notFound();

  const path = `/guides/${g.slug}`;
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: g.title, path },
  ]);
  const articleSchema = buildArticleSchema({
    headline: g.title,
    description: g.seoDescription,
    path,
  });
  const faqSchema = buildFaqSchema(g.faqs);

  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-4">
          <nav className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
            <Link href="/" className="hover:text-emerald-700">Home</Link>
            <span>/</span>
            <Link href="/guides" className="hover:text-emerald-700">Guides</Link>
            <span>/</span>
            <span className="text-slate-900">{g.badge}</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {g.title}
          </h1>
          <p className="text-base text-slate-600 font-medium">{g.summary}</p>
        </div>

        <div className="space-y-4">
          {g.steps.map((step) => (
            <div key={step.title} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-2">
              <h2 className="text-lg font-black text-slate-900">{step.title}</h2>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href={g.relatedToolHref}
            className="text-sm font-black text-emerald-400 hover:underline inline-flex items-center gap-1.5"
          >
            <span>{g.relatedToolLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download MyShop Free</span>
          </a>
        </div>
      </div>
    </div>
  );
}
