import Link from "next/link";
import { CheckCircle2, Download, Play, HelpCircle } from "lucide-react";
import type { TradeLanding } from "@/data/trades";
import { PLAY_STORE_URL } from "@/lib/constants";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo";

/** Reusable Trade Vertical Landing Template shared across grocery, bakery, pharmacy, and wholesale pages. */
export default function TradeLandingTemplate({ trade }: { trade: TradeLanding }) {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: trade.badge, path: `/${trade.slug}` },
  ]);
  const faqSchema = buildFaqSchema(trade.faqs);

  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs uppercase tracking-wider border border-emerald-300">
            {trade.badge}
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {trade.title}
          </h1>
          <p className="text-base sm:text-lg font-extrabold text-emerald-700">{trade.tamilHeadline}</p>
          <p className="text-base text-slate-600 font-medium max-w-3xl leading-relaxed">
            {trade.subtitle}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-sm inline-flex items-center gap-2 shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Install Free on Google Play</span>
            </a>
            <Link
              href="/demo"
              className="px-6 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-extrabold text-sm inline-flex items-center gap-2"
            >
              <Play className="w-4 h-4 text-emerald-700" />
              <span>Try Interactive Demo</span>
            </Link>
          </div>
        </div>

        <section className="space-y-4">
          <h2 className="text-2xl font-black text-slate-900">Counter Problems MyShop Eliminates</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trade.problems.map((prob, idx) => (
              <div key={prob.title} className="bg-white rounded-3xl p-6 border border-slate-200 space-y-2">
                <div className="text-xs font-black text-emerald-700">0{idx + 1}</div>
                <h3 className="text-lg font-black text-slate-900">{prob.title}</h3>
                <p className="text-sm text-slate-600 font-medium">{prob.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-black text-slate-900">Built-In Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {trade.features.map((feat) => (
              <div key={feat.title} className="bg-white rounded-3xl p-6 border border-slate-200 flex items-start gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-1" />
                <div>
                  <h3 className="text-base font-black text-slate-900">{feat.title}</h3>
                  <p className="text-sm text-slate-600 font-medium mt-1">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-4">
          <div className="flex items-center gap-2 text-base font-black text-slate-900">
            <HelpCircle className="w-5 h-5 text-emerald-600" />
            <span>Frequently Asked Questions</span>
          </div>
          <div className="divide-y divide-slate-100 space-y-4">
            {trade.faqs.map((faq) => (
              <div key={faq.q} className="pt-3 first:pt-0">
                <h3 className="text-sm font-black text-slate-900">{faq.q}</h3>
                <p className="text-sm text-slate-600 font-medium mt-1">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
