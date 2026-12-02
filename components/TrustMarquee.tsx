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

/**
 * Renders one track of capability badges for the infinite marquee.
 */
function MarqueeTrack({ hidden = false, trackKey }: { hidden?: boolean; trackKey: string }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-8 pr-8 text-xs font-extrabold text-emerald-100"
    >
      {TRUST_ITEMS.map((item) => (
        <span
          key={`${trackKey}-${item}`}
          className="inline-flex items-center gap-1.5 whitespace-nowrap"
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>{item}</span>
        </span>
      ))}
    </div>
  );
}

/** Horizontal capability marquee scrolling continuously across MyShop's core counter advantages. */
export default function TrustMarquee() {
  return (
    <div className="marquee-container relative bg-emerald-950 border-y border-emerald-800/70 py-3 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-emerald-950 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-emerald-950 to-transparent"
      />
      <div className="animate-marquee">
        <MarqueeTrack trackKey="t1" />
        <MarqueeTrack trackKey="t2" hidden />
        <MarqueeTrack trackKey="t3" hidden />
        <MarqueeTrack trackKey="t4" hidden />
      </div>
    </div>
  );
}
