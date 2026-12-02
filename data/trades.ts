import type { FaqEntry } from "@/lib/seo";

export interface TradeLanding {
  slug: string;
  badge: string;
  title: string;
  tamilHeadline: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  problems: { title: string; desc: string }[];
  features: { title: string; desc: string }[];
  faqs: FaqEntry[];
}

export const TRADES_REGISTRY: TradeLanding[] = [
  {
    slug: "supermarket-billing-app",
    badge: "SUPERMARKET & DEPARTMENTAL STORE POS",
    title: "Fast Supermarket Billing Without Expensive PC Hardware.",
    tamilHeadline: "சூப்பர் மார்க்கெட் பில்லிங் — இனி கம்ப்யூட்டர் இல்லாமலேயே!",
    subtitle:
      "Turn any Android phone or tablet into a laser-fast checkout counter. Scan packets via phone camera, hold busy carts, print 80mm thermal receipts, and track live inventory offline.",
    seoTitle: "Free Supermarket Billing App & POS for Android — MyShop POS",
    seoDescription:
      "Fast Android billing software for Indian supermarkets and mini-marts. 0.2s camera barcode scanning, 80mm thermal printing, CSV catalog import, and offline SQLite speed.",
    keywords: ["supermarket billing app android", "departmental store pos india", "free mini mart billing software"],
    problems: [
      { title: "Evening & Weekend Queues", desc: "Slow manual search slows down busy counters and pushes shoppers away." },
      { title: "Thousands of SKUs to Enter", desc: "Typing barcode items one by one delays digital launch." },
      { title: "Internet Outages Stop Billing", desc: "Cloud-only POS freezes whenever shop broadband drops." },
    ],
    features: [
      { title: "0.2-Sec Camera Barcode Scanning", desc: "Rapid continuous packet scanning with audio beep confirmation—zero ₹3,000 gun needed." },
      { title: "Hold & Recall Multiple Carts", desc: "Park an active customer cart when they step back for another aisle item and bill the next shopper." },
      { title: "80mm Thermal Receipt Printing", desc: "Crisp multi-column supermarket receipts over Bluetooth ESC/POS printers." },
      { title: "CSV / Excel Bulk Catalog Import", desc: "Upload thousands of grocery barcodes, MRPs, and stock levels in seconds." },
    ],
    faqs: [
      {
        q: "Can MyShop scan barcodes quickly for crowded supermarkets?",
        a: "Yes. The phone camera barcode scanner supports rapid scanning with beep feedback, alongside search-by-name and quick category filters.",
      },
      {
        q: "Does supermarket billing work if Wi-Fi goes down?",
        a: "Yes. All transactions are stored in local SQLite first and queued safely in the background sync outbox.",
      },
    ],
  },
  {
    slug: "bakery-billing-app",
    badge: "BAKERY, CAKE & SWEET SHOP POS",
    title: "Bakery Billing, Custom Cake Orders & EOD Wastage in One App.",
    tamilHeadline: "பேக்கரி & ஸ்வீட் ஸ்டால் பில்லிங் + கேக் ஆர்டர் புக்கிங்!",
    subtitle:
      "Quick-tap tiles for fresh items without barcodes, weight or piece billing for sweets, custom cake advance bookings with thermal KOTs, and End-of-Day wastage tracking.",
    seoTitle: "Bakery & Sweet Shop Billing App (Cake Orders, KOT & Weight) | MyShop",
    seoDescription:
      "Offline Android POS built for Indian bakeries and sweet shops: quick-sale tiles, custom birthday cake booking, advance tracking, thermal KOT printing, and EOD wastage.",
    keywords: ["bakery billing app android", "sweet shop billing software", "cake order booking app"],
    problems: [
      { title: "Fresh Items Have No Barcodes", desc: "Puffs, samosas, and pastries need instant 1-tap picture/tile buttons during rush hours." },
      { title: "Lost Cake Advance Slips", desc: "Custom birthday cake orders written on paper notes lead to missed pickup times and flavor errors." },
      { title: "Uncounted End-of-Day Wastage", desc: "Unsold same-day puffs and bread ruin profit accuracy if not logged cleanly." },
    ],
    features: [
      { title: "Bakery Quick-Sale Grid", desc: "Pin puffs, buns, snacks, and beverages to large 1-tap quick-sale tiles." },
      { title: "Custom Cake Order & Advance Tracking", desc: "Capture flavor, weight (kg), custom message, pickup date/time, and advance paid—with thermal KOT print." },
      { title: "Weight & Piece Billing", desc: "Sell Mysore pak or mixtures by weight (250g / ₹100 worth) and pastries by piece." },
      { title: "EOD Perishable Wastage", desc: "Deduct unsold end-of-day batches cleanly so your net profit report reflects real margins." },
    ],
    faqs: [
      {
        q: "Can I take custom cake bookings with advance payment?",
        a: "Yes. MyShop includes a dedicated Custom Order Booking dialog that tracks advance paid, balance due at pickup, flavor notes, and prints a kitchen/counter ticket.",
      },
      {
        q: "Can I sell sweets by rupee amount like ₹100 of mixture?",
        a: "Yes. Switch Smart Weight to Amount Mode, enter ₹100, and MyShop automatically calculates exact grams and deducts stock.",
      },
    ],
  },
  {
    slug: "fruit-vegetable-billing-app",
    badge: "FRUIT, VEGETABLE & DAIRY STALL POS",
    title: "Sell by Kilo, Gram, or Rupee Amount in Seconds.",
    tamilHeadline: "காய்கறி & பழக்கடை பில்லிங் — எடை & ரூபாய் கணக்கு உடனே!",
    subtitle:
      "Built-in Smart Weight calculator with tare subtraction handles loose produce fast—even without internet at market stalls.",
    seoTitle: "Fruit & Vegetable Shop Billing App (Weight & Amount Mode) | MyShop",
    seoDescription:
      "Fast mobile billing app for vegetable, fruit, and dairy shops in India. Calculate weight from ₹-amount, subtract basket tare weight, track daily hotel udhaar, and print offline.",
    keywords: ["vegetable shop billing app", "fruit stall pos android", "loose weight billing software"],
    problems: [
      { title: "Manual Mental Math on Loose Weights", desc: "Customers ask for ₹30 coriander or 350g tomatoes, slowing down every sale." },
      { title: "Basket/Container Tare Weight", desc: "Forgetting to subtract plastic basket or pouch weight causes billing disputes." },
      { title: "Hotel & Regular Credit Dues", desc: "Daily restaurant deliveries on credit get lost across paper slips." },
    ],
    features: [
      { title: "Weight ↔ Amount Instant Toggle", desc: "Type 0.750 kg OR type ₹50—MyShop computes the exact quantity and line total automatically." },
      { title: "Tare Weight Deduction", desc: "Configure container/bag tare grams per product so customers only pay for net weight." },
      { title: "Perishable Wastage & Margin Tracking", desc: "Record spoiled produce separately from sales to track real shop profitability." },
      { title: "WhatsApp Udhaar Reminders", desc: "Send weekly hotel or household credit statements on WhatsApp in 1 tap." },
    ],
    faqs: [
      {
        q: "Does it work on the roadside or market where mobile data is weak?",
        a: "Yes. MyShop runs 100% offline using local SQLite storage on your Android phone.",
      },
    ],
  },
  {
    slug: "medical-store-billing-app",
    badge: "MEDICAL STORE & PHARMACY STOCK",
    title: "Track Medicine Batches, Expiry Dates & MRP Effortlessly.",
    tamilHeadline: "மெடிக்கல் ஸ்டோர் பில்லிங் — பேட்ச் & எக்ஸ்பயரி தேதி கட்டுப்பாடு!",
    subtitle:
      "Batch-level inventory with FIFO (oldest-expiry-first) deduction, purchase inward entry, HSN/GST slabs, and monthly patient khata.",
    seoTitle: "Medical Store Billing App with Batch & Expiry Tracking | MyShop",
    seoDescription:
      "Offline pharmacy and medical store billing app for Android with FIFO batch tracking, expiry date alerts, HSN/GST calculation, and regular patient credit ledgers.",
    keywords: ["medical store billing app", "pharmacy expiry tracking pos", "chemist billing software android"],
    problems: [
      { title: "Expired Strips Left on Shelf", desc: "Selling newer batches first leaves older medicine batches to expire silently." },
      { title: "Multiple Supplier Batches", desc: "Same tablet arriving from different distributors with different expiry dates and MRPs." },
      { title: "Monthly Chronic Patient Dues", desc: "Regular neighbourhood patients settle bills monthly and need clear itemized statements." },
    ],
    features: [
      { title: "FIFO Batch & Expiry Tracking", desc: "Record batch numbers and expiry dates during purchase entry; POS deducts oldest-expiring stock first." },
      { title: "Expiring Soon & Low-Stock Alerts", desc: "Dashboard alerts highlight near-expiry batches before money goes to waste." },
      { title: "Barcode Scanning & GST Slabs", desc: "Scan medicine boxes with phone camera and apply 5% or 12% GST with HSN codes." },
      { title: "Regular Patient Khata", desc: "Track credit sales and share clear WhatsApp balance reminders." },
    ],
    faqs: [
      {
        q: "Can I track expiry dates for every batch I purchase?",
        a: "Yes. Purchase inward and inventory management store batch numbers, expiry dates, purchase rates, and MRPs per batch.",
      },
    ],
  },
  {
    slug: "wholesale-distributor-billing-app",
    badge: "WHOLESALE, GODOWN & DISTRIBUTOR POS",
    title: "Supplier Ledgers, Purchase Bills & Retailer Udhaar in Sync.",
    tamilHeadline: "மொத்த வியாபாரம் & விநியோகஸ்தர் பில்லிங் ஆப்!",
    subtitle:
      "Record inward purchase invoices, track supplier payables, bill retailers with credit limits, and export CSV/Excel profit reports.",
    seoTitle: "Wholesale & Distributor Billing App (Purchase & Credit Ledger) | MyShop",
    seoDescription:
      "Android POS & ledger app for wholesalers and small distributors. Manage supplier purchase invoices, retailer credit limits, WhatsApp reminders, and offline billing.",
    keywords: ["wholesale billing app android", "distributor credit management app", "supplier purchase ledger app"],
    problems: [
      { title: "Uncontrolled Retailer Credit", desc: "Retailer dues balloon when credit limits aren't checked at billing time." },
      { title: "Distributor Purchase Rate Changes", desc: "Supplier prices fluctuate weekly without tracking cost-rate history." },
      { title: "Slow Godown Connectivity", desc: "Warehouse and delivery vans lose internet signal while billing." },
    ],
    features: [
      { title: "Purchase Inward & Supplier Ledgers", desc: "Log vendor bills, track partial/credit payables, and update stock + cost price automatically." },
      { title: "Customer Credit Limits", desc: "Configure max credit thresholds per buyer and monitor running balances in real time." },
      { title: "WhatsApp Payment Collection", desc: "Send polite outstanding reminders with exact balances via WhatsApp." },
      { title: "Offline Godown Ready", desc: "Create full bills and record payments in zero-signal godowns." },
    ],
    faqs: [
      {
        q: "Can I manage both customer receivables and supplier payables?",
        a: "Yes. MyShop keeps separate double-entry ledgers for both Customers (receivables/udhaar) and Suppliers (payables).",
      },
    ],
  },
];

export function getTradeBySlug(slug: string): TradeLanding | undefined {
  return TRADES_REGISTRY.find((t) => t.slug === slug);
}
