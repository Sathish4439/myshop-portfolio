import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { GUIDES_REGISTRY } from "@/data/guides";
import { SITE_URL } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Shopkeeper Guides: Switching from Vyapar, Udhaar Khata, GST & Printers | MyShop",
  description:
    "Step-by-step guides for Indian kirana and supermarket owners on migrating from Vyapar, managing udhaar khata, making GST bills, and setting up Bluetooth thermal printers.",
  alternates: { canonical: `${SITE_URL}/guides` },
};

export default function GuidesHubPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
  ]);

  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs uppercase tracking-wider border border-emerald-300">
            <BookOpen className="w-3.5 h-3.5" />
            <span>RETAIL PLAYBOOKS</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Practical Guides for Grocery &amp; Kirana Owners
          </h1>
          <p className="text-base text-slate-600 font-medium">
            No jargon—clear step-by-step walkthroughs to modernize billing, GST, and customer credit at your counter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GUIDES_REGISTRY.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="bg-white rounded-3xl p-7 border-2 border-slate-200 hover:border-emerald-500 hover:shadow-lg transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-black text-emerald-700 uppercase">
                  <span>{guide.badge}</span>
                  <span className="text-slate-400">{guide.readTime}</span>
                </div>
                <h2 className="text-xl font-black text-slate-900">{guide.title}</h2>
                <p className="text-sm text-slate-600 font-medium">{guide.summary}</p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-700">
                <span>Read Guide</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
