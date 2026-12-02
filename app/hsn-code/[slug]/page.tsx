import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download, ArrowRight } from "lucide-react";
import { HSN_ENTRIES, getHsnBySlug } from "@/data/hsnCodes";
import { PLAY_STORE_URL, SITE_URL } from "@/lib/constants";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

interface HsnDetailProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return HSN_ENTRIES.map((e) => ({ slug: e.slug }));
}

function buildHsnSeoMeta(entry: (typeof HSN_ENTRIES)[number]) {
  const shortItem = entry.item.split(" (")[0].trim();
  const fullTitle = `HSN ${entry.hsn}: ${shortItem} GST Rate | MyShop`;
  const title =
    fullTitle.length <= 60
      ? fullTitle
      : `HSN ${entry.hsn} ${shortItem.slice(0, 36).trim()} | MyShop`;
  const rawDesc = `GST HSN code ${entry.hsn} for ${shortItem} (${entry.typicalGst}). ${entry.description}`;
  const description =
    rawDesc.length <= 155
      ? rawDesc
      : `${rawDesc.slice(0, 152).replace(/\s+\S*$/, "")}...`;
  return { title, description };
}

export function generateMetadata({ params }: HsnDetailProps): Metadata {
  const entry = getHsnBySlug(params.slug);
  if (!entry) return {};
  const { title, description } = buildHsnSeoMeta(entry);
  return buildPageMetadata({
    title,
    description,
    path: `/hsn-code/${entry.slug}`,
  });
}

export default function HsnDetailPage({ params }: HsnDetailProps) {
  const entry = getHsnBySlug(params.slug);
  if (!entry) notFound();

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "HSN Codes", path: "/hsn-code" },
    { name: `${entry.item} (${entry.hsn})`, path: `/hsn-code/${entry.slug}` },
  ]);

  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
          <Link href="/" className="hover:text-emerald-700">Home</Link>
          <span>/</span>
          <Link href="/hsn-code" className="hover:text-emerald-700">HSN Codes</Link>
          <span>/</span>
          <span className="text-slate-900">{entry.hsn}</span>
        </nav>

        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-5">
          <div className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-mono font-black text-xs">
            HSN HEADING: {entry.hsn}
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
            HSN Code for {entry.item}
          </h1>
          <p className="text-base text-slate-600 font-medium">{entry.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-xs font-bold uppercase text-slate-500">GST Chapter</div>
              <div className="text-sm font-black text-slate-900 mt-1">{entry.chapter}</div>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
              <div className="text-xs font-bold uppercase text-emerald-800">Typical GST Slab</div>
              <div className="text-sm font-black text-emerald-950 mt-1">{entry.typicalGst}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/tools/gst-calculator"
              className="px-5 py-3 rounded-xl bg-slate-900 text-white text-xs font-black inline-flex items-center gap-1.5"
            >
              <span>Calculate GST for {entry.item}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-emerald-700 text-white text-xs font-black inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Use in MyShop POS</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
