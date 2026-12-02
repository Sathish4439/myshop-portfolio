import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Download, CheckCircle2, Phone, ArrowRight } from "lucide-react";
import { CITIES_REGISTRY, getCityBySlug } from "@/data/cities";
import { PLAY_STORE_URL, SITE_URL, SUPPORT_PHONE_DISPLAY, SUPPORT_WHATSAPP_URL } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo";

interface CityPageProps {
  params: { city: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return CITIES_REGISTRY.map((c) => ({ city: c.slug }));
}

export function generateMetadata({ params }: CityPageProps): Metadata {
  const c = getCityBySlug(params.city);
  if (!c) return {};
  return {
    title: `Free Grocery & Kirana Billing Software in ${c.city} | MyShop POS`,
    description: `Offline Android billing software for kirana, maligai kadai, and supermarket stores in ${c.city}, ${c.state}. Phone camera barcode scanner, Bluetooth thermal receipts & WhatsApp khata.`,
    keywords: [
      `billing software in ${c.city.toLowerCase()}`,
      `kirana billing app ${c.city.toLowerCase()}`,
      `supermarket pos ${c.city.toLowerCase()}`,
      `maligai kadai billing app ${c.city.toLowerCase()}`,
    ],
    alternates: { canonical: `${SITE_URL}/billing-software/${c.slug}` },
  };
}

export default function CityLandingPage({ params }: CityPageProps) {
  const c = getCityBySlug(params.city);
  if (!c) notFound();

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: `Billing Software in ${c.city}`, path: `/billing-software/${c.slug}` },
  ]);

  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs uppercase tracking-wider border border-emerald-300">
            <MapPin className="w-3.5 h-3.5 text-emerald-700" />
            <span>{c.city}, {c.state} ({c.tamilCity})</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Offline Grocery &amp; Supermarket Billing App in {c.city}
          </h1>
          <p className="text-base text-slate-600 font-medium max-w-3xl leading-relaxed">
            {c.localHook}
          </p>
          <div className="text-xs font-bold text-slate-500">
            Popular retail hubs covered: <span className="text-slate-800">{c.neighborhoods}</span>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-sm inline-flex items-center gap-2 shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Download Free on Play Store</span>
            </a>
            <a
              href={SUPPORT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-[#25D366] text-white font-black text-sm inline-flex items-center gap-2 shadow-md"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp Local Onboarding ({SUPPORT_PHONE_DISPLAY})</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Zero PC or Scanner Needed", desc: "Use your Android smartphone camera to scan grocery packets in 0.2s." },
            { title: "100% Offline SQLite Speed", desc: "Bill continuously during evening power cuts or weak 4G signal." },
            { title: "Bluetooth Printer + WhatsApp Khata", desc: "Print 58mm/80mm receipts or send polite due reminders in one tap." },
          ].map((card) => (
            <div key={card.title} className="bg-white rounded-3xl p-6 border border-slate-200 space-y-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <h2 className="text-base font-black text-slate-900">{card.title}</h2>
              <p className="text-sm text-slate-600 font-medium">{card.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="text-sm font-black text-slate-900">
            Explore Free Tools for {c.city} Shopkeepers:
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/tools/upi-qr-code-generator" className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-emerald-100 text-xs font-extrabold text-slate-800">
              UPI QR Standee Maker
            </Link>
            <Link href="/tools/kirana-bill-format" className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-emerald-100 text-xs font-extrabold text-slate-800">
              Kirana Bill Format
            </Link>
            <Link href="/demo" className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1">
              <span>Live Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
