import { CheckCircle2 } from "lucide-react";

const TRUST_ITEMS = [
  "Works 100% Offline",
  "Phone Camera Barcode",
  "58mm & 80mm Thermal Print",
  "WhatsApp Khata & Dues",
  "Loose Weight & ₹-Amount Mode",
  "Bakery KOT & Custom Orders",
  "Low-Stock Alerts",
  "Zero Hardware Cost",
  "Zero Ads",
];

/** Horizontal capability strip highlighting MyShop's core counter advantages. */
export default function TrustMarquee() {
  return (
    <div className="bg-emerald-950 border-y border-emerald-800/70 py-3 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-extrabold text-emerald-100">
          {TRUST_ITEMS.map((item) => (
            <span key={item} className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
