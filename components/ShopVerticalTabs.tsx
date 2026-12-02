"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface ShopTab {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  points: string[];
  highlightLabel: string;
  highlightValue: string;
  href: string;
}

const SHOP_TABS: ShopTab[] = [
  {
    id: "kirana",
    label: "Kirana & Maligai",
    title: "Built for Maligai Kadai & Kirana Counters",
    subtitle: "Scan branded packets or sell loose rice, dal, and oil by weight or rupee amount.",
    points: [
      "Loose items by kg, gram, litre, or ₹50-worth auto calculation",
      "Pay-later digital khata with 1-tap WhatsApp reminders",
      "Hold busy customer carts while another customer fetches items",
    ],
    highlightLabel: "Smart Weight Mode",
    highlightValue: "₹50 Sugar → 1.042 kg auto-billed",
    href: "/maligai-kadai-billing-app",
  },
  {
    id: "supermarket",
    label: "Supermarket",
    title: "Supermarket Speed Without ₹35,000 PC Hardware",
    subtitle: "Phone camera laser barcode scanning plus 80mm thermal billing keeps queues moving.",
    points: [
      "0.2-sec continuous camera barcode scanning with low-light accuracy",
      "Bulk CSV / Excel catalog import for thousands of SKUs",
      "Category tiles + fast product search & MRP discounts",
    ],
    highlightLabel: "Peak Hour Ready",
    highlightValue: "3-Second Barcode Checkout",
    href: "/supermarket-billing-app",
  },
  {
    id: "bakery",
    label: "Bakery & Sweets",
    title: "Bakery Quick-Tap, Custom Cake Orders & KOTs",
    subtitle: "Bill fresh unbarcoded puffs, cakes, and sweets by piece or weight—plus festival pre-orders.",
    points: [
      "Quick-Sale Tile grid for counter items with zero barcode",
      "Custom Cake Order booking with flavor notes, advance paid & thermal KOT print",
      "End-of-Day (EOD) perishable wastage logging for accurate real margins",
    ],
    highlightLabel: "Built-In Bakery Suite",
    highlightValue: "Custom Orders + Advance + Thermal KOT",
    href: "/bakery-billing-app",
  },
  {
    id: "fruits",
    label: "Fruits & Vegetables",
    title: "Weighed Loose Produce & Perishable Control",
    subtitle: "Handle rapid morning price changes and exact net weight minus crate/bag tare.",
    points: [
      "Smart Weight dialog with preset tare weights (10g, 25g, 50g)",
      "Instant switch between Weight entry (kg/g) and ₹-Amount entry",
      "Daily hotel & regular buyer udhaar tracking on WhatsApp",
    ],
    highlightLabel: "Net Weight Accuracy",
    highlightValue: "Tare Weight Auto-Subtraction",
    href: "/fruit-vegetable-billing-app",
  },
  {
    id: "medical",
    label: "Medical & Pharmacy",
    title: "Batch & FIFO Expiry Stock Control",
    subtitle: "Always sell the oldest-expiring batch first and get alerted before strips expire on the shelf.",
    points: [
      "Batch-level inventory with expiry dates and FIFO deduction",
      "Strip/piece/pack billing with HSN & GST slab tracking",
      "Monthly regular patient credit ledger with WhatsApp statements",
    ],
    highlightLabel: "FIFO Batch Safety",
    highlightValue: "Batch MED-024 · Expiry Alert Ready",
    href: "/medical-store-billing-app",
  },
];

/** Interactive store-type explorer showing MyShop workflows tailored per Indian retail category. */
export default function ShopVerticalTabs() {
  const [selectedId, setSelectedId] = useState<string>("kirana");
  const active = SHOP_TABS.find((t) => t.id === selectedId) ?? SHOP_TABS[0];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs uppercase tracking-wider mb-3 border border-emerald-300">
            MADE FOR YOUR SHOP
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Whatever You Sell, It Fits Your Counter
          </h2>
          <p className="text-base text-slate-600 font-medium mt-3">
            Purpose-built workflows for Indian kirana stores, supermarkets, bakeries, produce stalls, and pharmacies.
          </p>
        </div>

        {/* Trade Selector Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {SHOP_TABS.map((tab) => {
            const isSelected = tab.id === active.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedId(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold border transition-all ${
                  isSelected
                    ? "bg-slate-900 text-white border-slate-900 shadow"
                    : "bg-white text-slate-700 border-slate-200 hover:border-emerald-400"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Trade Card */}
        <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-lg p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900">{active.title}</h3>
            <p className="text-base text-slate-600 font-medium">{active.subtitle}</p>
            <ul className="space-y-2.5 pt-1">
              {active.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm font-semibold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href={active.href}
                className="inline-flex items-center gap-2 text-sm font-black text-emerald-700 hover:text-emerald-800"
              >
                <span>Explore {active.label} Solution</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-950 to-slate-900 text-white border border-emerald-700/50 shadow-xl space-y-3">
              <div className="text-[11px] font-black uppercase tracking-wider text-emerald-400">
                {active.highlightLabel}
              </div>
              <div className="text-xl font-black leading-snug">{active.highlightValue}</div>
              <p className="text-xs text-slate-300 font-medium">
                Runs 100% offline in SQLite on any Android smartphone with zero dedicated POS terminal required.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
