import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Wrench, ShieldCheck, Download } from "lucide-react";
import { TOOLS_REGISTRY } from "@/data/tools";
import { PLAY_STORE_URL, SITE_URL } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Free Retail Shop Tools: GST Invoice, UPI QR Standee, HSN Finder & Barcode Maker | MyShop",
  description:
    "8 free browser tools for Indian kirana, supermarket, and retail store owners: UPI QR standee maker, GST invoice generator, Kirana bill format, GST calculator, GSTIN validator, HSN finder, and barcode label generator.",
  alternates: {
    canonical: `${SITE_URL}/tools`,
  },
};

const CATEGORIES = [
  "Bills & Documents",
  "GST & Compliance",
  "Labels & Inventory",
  "Pricing & Margin",
] as const;

export default function ToolsHubPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Free Shop Tools", path: "/tools" },
  ]);

  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs uppercase tracking-wider border border-emerald-300">
            <Wrench className="w-3.5 h-3.5 text-emerald-700" />
            <span>FREE SHOPKEEPER UTILITIES</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Free Tools for Your Shop.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
            Make GST or kirana invoices, print counter UPI QR standees, validate GSTIN numbers, look up HSN codes, and print barcode labels. No sign-up—nothing leaves your browser.
          </p>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Client-Side Privacy • Ready for Print &amp; PDF</span>
          </div>
        </div>

        {/* Tool Sections Grouped by Category */}
        <div className="space-y-10">
          {CATEGORIES.map((category) => {
            const tools = TOOLS_REGISTRY.filter((t) => t.category === category);
            return (
              <section key={category} className="space-y-4">
                <h2 className="text-xl font-black text-slate-900 border-b border-slate-200 pb-2">
                  {category}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {tools.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.slug}`}
                      className="bg-white rounded-3xl p-6 border-2 border-slate-200 hover:border-emerald-500 hover:shadow-xl transition-all flex flex-col justify-between gap-4 group"
                    >
                      <div className="space-y-2">
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {tool.category}
                        </span>
                        <h3 className="text-lg font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                          {tool.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                          {tool.description}
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-700 pt-2">
                        <span>Open Free Tool</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-black">Want all these built right into your counter phone?</h2>
            <p className="text-sm text-slate-300 font-medium">
              MyShop runs 100% offline with camera barcode scanning, Bluetooth printing, and WhatsApp khata.
            </p>
          </div>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm flex items-center gap-2 shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Get MyShop Free</span>
          </a>
        </div>
      </div>
    </div>
  );
}
