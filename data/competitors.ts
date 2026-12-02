import type { FaqEntry } from "@/lib/seo";

export interface ComparisonRow {
  feature: string;
  myshop: string;
  competitor: string;
}

export interface CompetitorPageData {
  slug: string;
  competitorName: string;
  badge: string;
  title: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  painPoints: { title: string; desc: string }[];
  rows: ComparisonRow[];
  migrationSteps: string[];
  faqs: FaqEntry[];
}

export const COMPETITORS_REGISTRY: CompetitorPageData[] = [
  {
    slug: "vyapar-alternative",
    competitorName: "Vyapar",
    badge: "MYSHOP VS VYAPAR",
    title: "Looking for a Faster, Lower-Cost Vyapar Alternative for Kirana POS?",
    subtitle:
      "MyShop puts your counter first: Free Forever Android billing with camera barcode scanning, Bluetooth thermal receipts, loose-weight math, and ₹49/mo optional Pro Cloud backup.",
    seoTitle: "Free Vyapar Alternative for Kirana & Grocery Shops | MyShop POS",
    seoDescription:
      "Compare MyShop vs Vyapar for Indian grocery & kirana shops. Save thousands on annual renewals with MyShop's Free Counter plan and 3-second mobile barcode POS.",
    keywords: ["vyapar alternative free", "myshop vs vyapar", "kirana billing app cheaper than vyapar"],
    painPoints: [
      { title: "High Annual Renewal Pricing", desc: "Desktop + mobile plans cost ₹3,799–₹4,399/year on renewal." },
      { title: "Accounting Screens Slow Down Counter Rush", desc: "Kirana cashiers need tap-and-scan speed, not complex voucher menus." },
      { title: "Watermarks or Limits on Free Tiers", desc: "Free mobile billing hides core convenience behind paid desktop upgrades." },
    ],
    rows: [
      { feature: "Core Counter Billing Price", myshop: "₹0 Forever (Free Counter)", competitor: "Limited mobile / ₹699–₹4,399/yr" },
      { feature: "Pro Cloud / Backup Plan", myshop: "₹49/month (₹490/year)", competitor: "₹3,799–₹4,399/year (Desktop + Mobile)" },
      { feature: "Phone Camera Barcode POS", myshop: "Included Free (0.2s scan)", competitor: "Requires scanner / paid tiers" },
      { feature: "Loose Weight (₹50 Sugar Mode)", myshop: "Built-in Smart Weight + Tare", competitor: "Manual qty calculation" },
      { feature: "Works 100% Offline", myshop: "Yes (Local SQLite Engine)", competitor: "Yes (Desktop/Mobile)" },
      { feature: "Bulk Excel/CSV Import", myshop: "Included Free", competitor: "Included" },
    ],
    migrationSteps: [
      "Export your Item List and Party/Customer balances from Vyapar as an Excel (.xlsx) or CSV file.",
      "Install MyShop POS on Android and open Inventory → Bulk Upload (or download our sample CSV).",
      "Import your items with MRP, selling price, purchase rate, tax %, and opening stock in one go.",
      "Start billing in 3 seconds and set a fresh invoice prefix (e.g. MY-) for clean numbering.",
    ],
    faqs: [
      {
        q: "Can I move my Vyapar product list to MyShop?",
        a: "Yes. Export your items as Excel/CSV from Vyapar and upload them into MyShop's Bulk Import tool without retyping.",
      },
      {
        q: "Is MyShop cheaper than Vyapar?",
        a: "Yes. MyShop's counter billing, barcode scanner, thermal printing, and customer khata cost ₹0 forever, and Pro Cloud backup is ₹490/year vs ₹3,799+/year.",
      },
    ],
  },
  {
    slug: "khatabook-alternative",
    competitorName: "Khatabook",
    badge: "MYSHOP VS KHATABOOK",
    title: "More Than Just an Udhaar Register: POS Billing + Stock + Khata Together.",
    subtitle:
      "Stop entering bills twice. With MyShop, every credit sale automatically updates stock, prints a thermal slip, and logs the customer's udhaar balance with 1-tap WhatsApp reminders.",
    seoTitle: "Best Khatabook Alternative with Barcode Billing & Inventory | MyShop POS",
    seoDescription:
      "Upgrade from manual khata entries to MyShop POS: automatic credit ledger updates on every sale, phone camera barcode billing, thermal print, and low-stock alerts.",
    keywords: ["khatabook alternative", "udhaar app with billing and stock", "myshop vs khatabook"],
    painPoints: [
      { title: "Double Data Entry", desc: "Credit ledger apps only record the total ₹ amount—you still miss itemized bills and stock deduction." },
      { title: "No Barcode or Thermal Printer Workflow", desc: "Customer asks for a proper itemized receipt and you still have to write paper slips." },
      { title: "Disconnected Inventory", desc: "Fast-moving rice, dal, and oil still run out unnoticed." },
    ],
    rows: [
      { feature: "Customer Udhaar Khata", myshop: "Automatic from POS Credit Checkout", competitor: "Manual ledger entry first" },
      { feature: "WhatsApp Payment Reminders", myshop: "Included Free (with Itemized Bill)", competitor: "Included" },
      { feature: "Camera Barcode POS", myshop: "Built-in 0.2s Camera Scanner", competitor: "Not POS-first" },
      { feature: "Stock Deduction & Low-Stock Alerts", myshop: "Real-time per item & batch", competitor: "Basic / separate" },
      { feature: "58mm/80mm Bluetooth Printing", myshop: "Full ESC/POS Receipt Support", competitor: "Limited" },
    ],
    migrationSteps: [
      "Keep your existing customer phone list ready.",
      "Install MyShop POS and add your credit customers under Customers → Add Customer.",
      "Choose 'Credit / Udhaar' during POS checkout so every item sold updates both stock and customer balance.",
      "Tap 'Remind' anytime to send a polite Tamil/English WhatsApp payment reminder.",
    ],
    faqs: [
      {
        q: "Does MyShop include WhatsApp udhaar reminders like Khatabook?",
        a: "Yes—for free. Plus every credit sale links directly to the exact items sold so customers never dispute old dues.",
      },
    ],
  },
  {
    slug: "mybillbook-alternative",
    competitorName: "myBillBook",
    badge: "MYSHOP VS MYBILLBOOK",
    title: "A True Offline-First myBillBook Alternative with a Free Counter Plan.",
    subtitle:
      "myBillBook charges ₹3,490–₹6,840/year with no permanent free tier. MyShop gives small shops unlimited offline Android POS, camera barcodes, and khata for ₹0.",
    seoTitle: "Free myBillBook Alternative with Offline POS & Thermal Print | MyShop",
    seoDescription:
      "Compare MyShop vs myBillBook: permanent Free Counter POS, 100% offline SQLite billing, ₹490/year Pro Cloud plan vs myBillBook's ₹3,490+/year subscription.",
    keywords: ["mybillbook alternative free", "offline billing app vs mybillbook", "myshop vs mybillbook"],
    painPoints: [
      { title: "No Permanent Free Tier", desc: "Only a short trial before requiring ₹3,490+/year." },
      { title: "POS Mode Locked Behind Top Plan", desc: "Dedicated POS counter billing requires higher-tier pricing (~₹6,840/yr)." },
      { title: "Needs Stable Internet", desc: "Web-first billing struggles in weak-signal markets." },
    ],
    rows: [
      { feature: "Permanent Free Plan", myshop: "Yes (₹0 Free Counter)", competitor: "No permanent free plan (trial only)" },
      { feature: "Paid Annual Cost", myshop: "₹490 / year (Pro)", competitor: "₹3,490 – ₹6,840 / year" },
      { feature: "Offline SQLite Billing", myshop: "100% Offline-First", competitor: "Online / sync dependent" },
      { feature: "Phone Camera Barcode Scan", myshop: "Free", competitor: "Paid plans" },
      { feature: "Bakery KOT & Smart Weight", myshop: "Built-in", competitor: "General invoicing only" },
    ],
    migrationSteps: [
      "Download your item sheet as CSV or Excel from myBillBook.",
      "Import it into MyShop using Bulk Product Upload.",
      "Pair your 58mm/80mm Bluetooth thermal printer in Settings → Printer.",
      "Start billing offline at zero monthly cost.",
    ],
    faqs: [
      {
        q: "Does MyShop work when broadband or 4G goes down?",
        a: "Yes. Unlike cloud-first billing tools, MyShop commits every sale locally in SQLite first and syncs in the background when online.",
      },
    ],
  },
  {
    slug: "best-kirana-billing-apps-india",
    competitorName: "Top Indian POS Apps",
    badge: "2026 INDIA MARKET COMPARISON",
    title: "Best Kirana & Grocery Billing Apps in India (2026 Comparison).",
    subtitle:
      "An honest side-by-side comparison of MyShop, KhazanaPOS, Vyapar, myBillBook, Khatabook, and Zoho POS on offline speed, hardware cost, and yearly pricing.",
    seoTitle: "Best Kirana & Grocery Billing Apps in India (2026 Price & Feature Comparison)",
    seoDescription:
      "Compare the best grocery billing and kirana POS apps in India: MyShop vs KhazanaPOS vs Vyapar vs myBillBook vs Khatabook vs Zoho POS.",
    keywords: ["best kirana billing app india", "best grocery pos software 2026", "free billing app comparison india"],
    painPoints: [
      { title: "Hidden Hardware Costs", desc: "Many desktop billing apps require a ₹30,000 PC + barcode gun + UPS before making one bill." },
      { title: "Subscription Lock-In", desc: "Annual renewals jump sharply from ₹699 offer pricing to ₹3,799–₹7,788/year." },
      { title: "Empty Setup Friction", desc: "Pick an app that supports bulk Excel import, loose weights, and local languages." },
    ],
    rows: [
      { feature: "MyShop POS (Android)", myshop: "₹0 Free Counter · ₹490/yr Pro", competitor: "100% Offline SQLite · Smart Weight · Bakery KOT" },
      { feature: "KhazanaPOS", myshop: "Free Counter · ₹1,199–₹5,999/yr", competitor: "Offline · 23 Languages · Windows/Mac/iOS/Android" },
      { feature: "Vyapar", myshop: "₹699/yr mobile · ₹3,799+/yr PC", competitor: "Deep accounting · Higher renewal prices" },
      { feature: "myBillBook", myshop: "₹3,490–₹6,840/yr", competitor: "Web + Mobile invoicing · POS on higher plans" },
      { feature: "Zoho POS", myshop: "Free (50 sales/mo) · ₹7,788+/yr", competitor: "Multi-register chain retail · Higher cost" },
      { feature: "Khatabook", myshop: "Free khata · Undisclosed paid tiers", competitor: "Khata-first · Basic billing" },
    ],
    migrationSteps: [
      "List whether you bill from a single phone (use MyShop Free) or multiple PC counters.",
      "Test offline speed by switching Airplane Mode ON before billing.",
      "Verify 58mm/80mm Bluetooth thermal printer formatting and WhatsApp sharing.",
      "Import your initial 50 fast-moving grocery items via CSV or barcode scan.",
    ],
    faqs: [
      {
        q: "Which billing app is best if I only have an Android phone and a Bluetooth printer?",
        a: "MyShop is built specifically for Android phone + 58mm/80mm Bluetooth printer counters—requiring ₹0 PC investment and ₹0 per-bill fees.",
      },
    ],
  },
];

export function getCompetitorBySlug(slug: string): CompetitorPageData | undefined {
  return COMPETITORS_REGISTRY.find((c) => c.slug === slug);
}
