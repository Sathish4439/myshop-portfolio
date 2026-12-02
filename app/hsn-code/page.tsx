import type { Metadata } from "next";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { HSN_ENTRIES } from "@/data/hsnCodes";
import { SITE_URL } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Grocery & Retail HSN Code List (Rice, Dal, Atta, Oil, Soap) | MyShop POS",
  description:
    "Quick reference HSN code and GST slab directory for Indian kirana, supermarket, bakery, and retail shopkeepers.",
  alternates: { canonical: `${SITE_URL}/hsn-code` },
};

export default function HsnDirectoryPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "HSN Code Directory", path: "/hsn-code" },
  ]);

  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
              HSN Code List for Common Shop Items
            </h1>
            <p className="text-base text-slate-600 font-medium">
              Tap any grocery, bakery, or retail category below to view its GST HSN heading and typical tax slab.
            </p>
          </div>
          <Link
            href="/tools/hsn-code-finder"
            className="px-5 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs inline-flex items-center gap-2 shrink-0"
          >
            <Search className="w-4 h-4" />
            <span>Open Interactive HSN Search</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {HSN_ENTRIES.map((entry) => (
            <Link
              key={entry.slug}
              href={`/hsn-code/${entry.slug}`}
              className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-emerald-500 hover:shadow-md transition-all flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="font-mono text-sm font-black text-emerald-700">HSN {entry.hsn}</div>
                <div className="font-black text-sm text-slate-900 truncate">{entry.item}</div>
                <div className="text-[11px] text-slate-500 truncate">{entry.typicalGst}</div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
