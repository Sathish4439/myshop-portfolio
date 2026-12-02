import Link from "next/link";
import { ShieldCheck, Download, ArrowRight, HelpCircle } from "lucide-react";
import { PLAY_STORE_URL } from "@/lib/constants";
import { TOOLS_REGISTRY, type ToolRegistryItem } from "@/data/tools";
import { buildBreadcrumbSchema, buildFaqSchema, buildWebAppSchema } from "@/lib/seo";

interface ToolShellProps {
  tool: ToolRegistryItem;
  children: React.ReactNode;
}

/** Shared SEO shell for all free browser retail tools (JSON-LD schemas, privacy trust badge, Play Store CTA, FAQs). */
export default function ToolShell({ tool, children }: ToolShellProps) {
  const path = `/tools/${tool.slug}`;
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Free Shop Tools", path: "/tools" },
    { name: tool.shortTitle, path },
  ]);
  const webAppSchema = buildWebAppSchema({
    name: tool.name,
    description: tool.seoDescription,
    path,
  });
  const faqSchema = buildFaqSchema(tool.faqs);
  const otherTools = TOOLS_REGISTRY.filter((t) => t.slug !== tool.slug).slice(0, 3);

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Breadcrumb (hidden on print) */}
        <div className="space-y-3 print:hidden">
          <nav className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
            <Link href="/" className="hover:text-emerald-700">Home</Link>
            <span>/</span>
            <Link href="/tools" className="hover:text-emerald-700">Free Tools</Link>
            <span>/</span>
            <span className="text-slate-900">{tool.shortTitle}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-[11px] uppercase tracking-wider border border-emerald-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>Free • No Sign-up • Runs 100% in Browser</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                {tool.name}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 font-medium">{tool.description}</p>
            </div>
          </div>
        </div>

        {/* Interactive Tool Canvas */}
        <div>{children}</div>

        {/* App Automation Callout (hidden on print) */}
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-emerald-700/40 print:hidden">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="text-xs font-black uppercase tracking-wider text-emerald-400">
              AUTOMATE THIS AT YOUR COUNTER
            </div>
            <h2 className="text-xl sm:text-2xl font-black">
              Do This Automatically Inside MyShop Android POS
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-medium max-w-2xl">
              Save your shop items, HSN codes, UPI ID, and customers once—bill offline in 3 seconds, print on 58mm/80mm Bluetooth printers, and share on WhatsApp.
            </p>
          </div>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Install MyShop Free</span>
          </a>
        </div>

        {/* FAQ & More Tools (hidden on print) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 print:hidden">
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-4">
            <div className="flex items-center gap-2 text-sm font-black text-slate-900">
              <HelpCircle className="w-4 h-4 text-emerald-600" />
              <span>Frequently Asked Questions</span>
            </div>
            <div className="divide-y divide-slate-100 space-y-4">
              {tool.faqs.map((faq) => (
                <div key={faq.q} className="pt-3 first:pt-0">
                  <h3 className="text-sm font-black text-slate-900">{faq.q}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-4">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
              More Free Shopkeeper Tools
            </h3>
            <div className="space-y-3">
              {otherTools.map((ot) => (
                <Link
                  key={ot.slug}
                  href={`/tools/${ot.slug}`}
                  className="block p-3.5 rounded-2xl border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/40 transition-all"
                >
                  <div className="flex items-center justify-between text-xs font-black text-slate-900">
                    <span>{ot.shortTitle}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium mt-1 line-clamp-2">
                    {ot.description}
                  </p>
                </Link>
              ))}
              <Link
                href="/tools"
                className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-700 hover:text-emerald-800 pt-1"
              >
                <span>View all {TOOLS_REGISTRY.length} tools</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
