import Link from "next/link";
import { Check, Download, ArrowRight } from "lucide-react";
import type { CompetitorPageData } from "@/data/competitors";
import { PLAY_STORE_URL } from "@/lib/constants";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo";

/** Reusable Competitor Comparison Template shared across Vyapar, Khatabook, myBillBook & Top Apps pages. */
export default function CompetitorLandingTemplate({ comp }: { comp: CompetitorPageData }) {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: comp.badge, path: `/${comp.slug}` },
  ]);
  const faqSchema = buildFaqSchema(comp.faqs);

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
            {comp.badge}
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {comp.title}
          </h1>
          <p className="text-base text-slate-600 font-medium max-w-3xl leading-relaxed">
            {comp.subtitle}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-sm inline-flex items-center gap-2 shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Try MyShop Free Forever</span>
            </a>
            <Link
              href="/guides/how-to-switch-from-vyapar"
              className="px-6 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-extrabold text-sm inline-flex items-center gap-2"
            >
              <span>Migration Guide</span>
              <ArrowRight className="w-4 h-4 text-emerald-700" />
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-900 text-white text-xs uppercase font-black">
                <th className="p-4 sm:p-5">Feature / Criteria</th>
                <th className="p-4 sm:p-5 bg-emerald-900 text-emerald-300">MyShop POS</th>
                <th className="p-4 sm:p-5">{comp.competitorName}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-semibold">
              {comp.rows.map((r) => (
                <tr key={r.feature} className="hover:bg-slate-50">
                  <td className="p-4 sm:p-5 font-black text-slate-900">{r.feature}</td>
                  <td className="p-4 sm:p-5 text-emerald-800 bg-emerald-50/50 font-extrabold">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{r.myshop}</span>
                    </span>
                  </td>
                  <td className="p-4 sm:p-5 text-slate-600">{r.competitor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-4">
            <h2 className="text-xl font-black text-slate-900">
              Why Shopkeepers Compare Against {comp.competitorName}
            </h2>
            <div className="space-y-4">
              {comp.painPoints.map((p) => (
                <div key={p.title} className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="font-black text-sm text-slate-900">{p.title}</div>
                  <p className="text-xs text-slate-600 font-medium mt-1">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-4">
            <h2 className="text-xl font-black text-slate-900">Switch in 4 Easy Steps</h2>
            <ol className="space-y-3">
              {comp.migrationSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm font-semibold text-slate-700">
                  <span className="w-6 h-6 rounded-full bg-emerald-700 text-white text-xs font-black flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
