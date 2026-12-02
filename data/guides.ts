import type { FaqEntry } from "@/lib/seo";

export interface GuideStep {
  title: string;
  body: string;
}

export interface GuideArticle {
  slug: string;
  badge: string;
  title: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  readTime: string;
  steps: GuideStep[];
  relatedToolHref: string;
  relatedToolLabel: string;
  faqs: FaqEntry[];
}

export const GUIDES_REGISTRY: GuideArticle[] = [
  {
    slug: "how-to-switch-from-vyapar",
    badge: "MIGRATION GUIDE",
    title: "How to Switch from Vyapar to MyShop Without Losing Your Data",
    summary:
      "Move your product catalog, selling prices, HSN codes, and opening stock from Vyapar to MyShop POS in four safe steps without interrupting daily billing.",
    seoTitle: "How to Switch from Vyapar Without Losing Data (Step-by-Step) | MyShop",
    seoDescription:
      "Follow this 4-step guide to export your items and stock from Vyapar as Excel/CSV and import them cleanly into MyShop POS.",
    readTime: "4 min read",
    steps: [
      {
        title: "Step 1: Export Your Item List & Party Balances as Excel",
        body: "Open Vyapar during a quiet hour before opening or after closing. Export your Item Details report and Party Report to Excel (.xlsx) or CSV.",
      },
      {
        title: "Step 2: Save Past Bills & GST Reports for 6-Year Records",
        body: "Under GST rules, historical sales/purchase invoices must be archived. Download your old Vyapar PDF/Excel bill archive before cancelling any subscription.",
      },
      {
        title: "Step 3: Upload into MyShop via Bulk Product Import",
        body: "In MyShop, go to Inventory → Bulk Import and select your CSV/Excel file (or download our sample CSV first to verify column names like Name, MRP, SellingPrice, OpeningStock).",
      },
      {
        title: "Step 4: Set a New Invoice Prefix & Start Billing Offline",
        body: "In Settings → Invoice Configuration, pick a fresh series prefix (e.g. MY-) so new receipt numbers never clash with your old Vyapar numbers.",
      },
    ],
    relatedToolHref: "/tools/kirana-bill-format",
    relatedToolLabel: "Try Editable Kirana Bill Format",
    faqs: [
      {
        q: "Can I import my product catalog into MyShop for free?",
        a: "Yes. Bulk CSV and Excel product import is included on the Free Counter plan.",
      },
    ],
  },
  {
    slug: "how-to-keep-udhaar-khata",
    badge: "UDHAAR MANAGEMENT GUIDE",
    title: "How to Keep Digital Udhaar Khata & Collect Dues Faster on WhatsApp",
    summary:
      "Replace torn credit notebooks with automated per-customer credit ledgers, credit limits, and polite 1-tap WhatsApp reminders.",
    seoTitle: "How to Keep Udhaar Khata for Your Grocery Shop (Digital Guide) | MyShop",
    seoDescription:
      "Best practices for kirana shopkeepers to track customer udhaar, set credit limits, record part-payments, and collect dues politely on WhatsApp.",
    readTime: "3 min read",
    steps: [
      {
        title: "1. Create One Digital Account per Regular Family",
        body: "Save the customer's full name and 10-digit WhatsApp mobile number once. Never combine multiple family members on loose paper slips.",
      },
      {
        title: "2. Link Credit Directly to Itemized POS Checkout",
        body: "When a regular buys groceries on credit, select 'Credit / Khata' at payment. Both the items bought and the balance due are recorded together.",
      },
      {
        title: "3. Set Safe Credit Limits",
        body: "Assign a sensible credit limit per customer (e.g. ₹2,000 or ₹5,000) based on monthly repayment reliability.",
      },
      {
        title: "4. Send Polite Monthly WhatsApp Reminders with Exact Balance",
        body: "Use MyShop's 1-tap WhatsApp reminder on salary week (1st–5th of the month) so customers see the exact pending rupee total and pay via UPI.",
      },
    ],
    relatedToolHref: "/tools/upi-qr-code-generator",
    relatedToolLabel: "Create Shop Counter UPI QR Standee",
    faqs: [
      {
        q: "Do I need internet to record udhaar sales?",
        a: "No. Recording credit sales and part payments works 100% offline. Internet is only needed when opening WhatsApp to send a reminder.",
      },
    ],
  },
  {
    slug: "how-to-make-a-gst-bill",
    badge: "GST COMPLIANCE GUIDE",
    title: "How to Make a Proper GST Tax Invoice for Your Shop (CGST, SGST & IGST)",
    summary:
      "Everything a compliant Indian GST retail or B2B invoice must show—HSN length rules, CGST+SGST vs IGST state check, and amount in words.",
    seoTitle: "How to Make a GST Bill for Your Shop: Step-by-Step Guide | MyShop",
    seoDescription:
      "Learn mandatory GST invoice fields, 4-digit vs 6-digit HSN rules, and when to charge CGST+SGST vs IGST for Indian shops.",
    readTime: "4 min read",
    steps: [
      {
        title: "1. Add Your Shop GSTIN, Legal Name & Address",
        body: "Ensure your 15-digit GSTIN and store address appear clearly at the top of every tax invoice.",
      },
      {
        title: "2. Validate the Buyer's GSTIN & State Code for B2B Sales",
        body: "Check the first 2 digits of the buyer's GSTIN (e.g. 33 = Tamil Nadu). Same state charges CGST + SGST; different state charges IGST.",
      },
      {
        title: "3. Include HSN Codes per Item",
        body: "Shops with turnover up to ₹5 crore must print at least 4-digit HSN codes (6 digits above ₹5 crore).",
      },
      {
        title: "4. Show Taxable Value, Slab Split & Amount in Words",
        body: "Display taxable subtotal, tax per slab (5%, 12%, 18%), grand total rounded off, and total amount in words.",
      },
    ],
    relatedToolHref: "/tools/invoice-generator",
    relatedToolLabel: "Open Free GST Invoice Generator",
    faqs: [
      {
        q: "What if my shop is not registered under GST?",
        a: "If your annual turnover is below the GST threshold and you are unregistered, leave GST disabled and issue a simple cash memo / bill of supply.",
      },
    ],
  },
  {
    slug: "how-to-connect-bluetooth-thermal-printer",
    badge: "HARDWARE SETUP GUIDE",
    title: "How to Connect Any 58mm or 80mm Bluetooth Thermal Printer in 3 Minutes",
    summary:
      "Step-by-step pairing and auto-print configuration for TVS, Everycom, NGX, HOIN, and generic ESC/POS Bluetooth printers on Android.",
    seoTitle: "How to Connect a Bluetooth Thermal Printer for Billing on Android | MyShop",
    seoDescription:
      "Step-by-step guide to pair 58mm and 80mm Bluetooth thermal receipt printers with your Android billing app and fix common connection errors.",
    readTime: "3 min read",
    steps: [
      {
        title: "1. Load Thermal Paper Roll Properly",
        body: "Ensure the glossy thermal side faces the printer's heating head—if loaded upside down, the printer feeds blank paper.",
      },
      {
        title: "2. Pair Once in Android Bluetooth Settings",
        body: "Turn on printer power, open Android Settings → Bluetooth, tap the printer name (e.g. MTP-2, RPP02N, Everycom) and enter PIN 0000 or 1234.",
      },
      {
        title: "3. Select Paper Width (58mm vs 80mm) in MyShop",
        body: "Open MyShop → Settings → Printer Setup, pick your paired printer, choose 58mm (32-column) or 80mm (48-column), and tap Print Test Slip.",
      },
      {
        title: "4. Enable Auto-Print on Checkout",
        body: "Turn on Auto-Print so every completed bill automatically reconnects and prints in under 1 second.",
      },
    ],
    relatedToolHref: "/hardware",
    relatedToolLabel: "View Full Tested Printer Compatibility List",
    faqs: [
      {
        q: "Why does my printer feed blank paper?",
        a: "Thermal paper only prints on one chemically coated side. Flip the roll over inside the paper compartment and close the lid.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES_REGISTRY.find((g) => g.slug === slug);
}
