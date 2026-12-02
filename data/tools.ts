import type { FaqEntry } from "@/lib/seo";

export interface ToolRegistryItem {
  slug: string;
  name: string;
  shortTitle: string;
  category: "Bills & Documents" | "GST & Compliance" | "Labels & Inventory" | "Pricing & Margin";
  description: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  faqs: FaqEntry[];
}

export const TOOLS_REGISTRY: ToolRegistryItem[] = [
  {
    slug: "upi-qr-code-generator",
    name: "UPI QR Code & Counter Standee Generator",
    shortTitle: "UPI QR Standee Maker",
    category: "Bills & Documents",
    description:
      "Create a scannable shop counter UPI QR code with your shop name and optional fixed amount. Download as a printable standee PNG.",
    seoTitle: "Free UPI QR Code Generator & Shop Standee Maker | MyShop POS",
    seoDescription:
      "Generate a free UPI QR code and printable counter standee for your kirana or retail shop. Supports Google Pay, PhonePe, Paytm, and BHIM with optional fixed amount.",
    keywords: ["upi qr code generator", "shop counter upi standee", "fixed amount upi qr", "kirana upi qr maker"],
    faqs: [
      {
        q: "Does this UPI QR code work with Google Pay, PhonePe, and Paytm?",
        a: "Yes. It generates an official NPCI standard upi://pay link recognized by every Indian UPI app including Google Pay, PhonePe, Paytm, and BHIM.",
      },
      {
        q: "Is my UPI ID stored on any server?",
        a: "No. Everything is generated locally inside your browser using client-side JavaScript. Payments go straight to your bank account.",
      },
    ],
  },
  {
    slug: "invoice-generator",
    name: "Free GST Tax Invoice Generator",
    shortTitle: "GST Invoice Generator",
    category: "Bills & Documents",
    description:
      "Create and print A4 GST tax invoices with shop & buyer GSTIN, HSN codes, auto CGST+SGST or IGST split, and amount in words.",
    seoTitle: "Free GST Invoice Generator Online (CGST, SGST, IGST & PDF Print) | MyShop",
    seoDescription:
      "Create GST-compliant A4 tax invoices online with HSN codes, CGST/SGST or IGST tax splits, and total in words. Free, no sign-up required.",
    keywords: ["gst invoice generator free", "online tax invoice maker india", "cgst sgst invoice pdf"],
    faqs: [
      {
        q: "When should I use CGST + SGST vs IGST?",
        a: "If your buyer is in the same state as your shop, split GST equally into CGST + SGST. For out-of-state buyers, charge full IGST.",
      },
      {
        q: "Can I make unlimited GST bills on my phone offline?",
        a: "Yes—install the MyShop Android app to store your items, HSN codes, and GSTIN once and bill customers offline in 3 seconds.",
      },
    ],
  },
  {
    slug: "kirana-bill-format",
    name: "Kirana & Maligai Kadai Bill Format Maker",
    shortTitle: "Kirana Bill Format",
    category: "Bills & Documents",
    description:
      "Ready-to-edit grocery & maligai store bill template in English/Tamil with rice, dal, oil, and masala sample items. Print on A4 or receipt paper.",
    seoTitle: "Kirana & Maligai Kadai Bill Format Free (Editable & Printable) | MyShop",
    seoDescription:
      "Free editable kirana and maligai store cash memo and grocery bill format. Customize shop header, items, weights, and print immediately.",
    keywords: ["kirana bill format", "maligai kadai bill format", "grocery shop cash memo format"],
    faqs: [
      {
        q: "Can I make bills without GST registration?",
        a: "Yes. Uncheck GST mode in this kirana bill maker to generate a clean retail cash memo / bill of supply.",
      },
      {
        q: "How do I print bills on a 58mm or 80mm Bluetooth printer?",
        a: "Use the MyShop Android POS app—it connects directly to any standard ESC/POS Bluetooth thermal printer with no computer needed.",
      },
    ],
  },
  {
    slug: "gst-calculator",
    name: "GST Calculator (Inclusive & Exclusive)",
    shortTitle: "GST Calculator",
    category: "GST & Compliance",
    description:
      "Add GST to base prices or extract base value and CGST/SGST/IGST from GST-inclusive MRP across 0%, 5%, 12%, 18%, and 28% slabs.",
    seoTitle: "Free GST Calculator India (Add/Remove GST, CGST & SGST Split) | MyShop",
    seoDescription:
      "Calculate inclusive and exclusive Indian GST amounts instantly across 5%, 12%, 18%, and 28% slabs with CGST, SGST, and IGST breakdowns.",
    keywords: ["gst calculator india", "inclusive gst calculator", "reverse gst calculator"],
    faqs: [
      {
        q: "How do I calculate GST from an MRP-inclusive price?",
        a: "Select Inclusive GST mode. The calculator divides by (1 + GST%/100) to extract the exact taxable base value and tax split.",
      },
      {
        q: "Does MyShop POS calculate inclusive and exclusive GST automatically?",
        a: "Yes. You can configure tax rate per grocery product inside MyShop so every bill computes tax cleanly.",
      },
    ],
  },
  {
    slug: "gstin-checker",
    name: "GSTIN Validator & State Code Checker",
    shortTitle: "GSTIN Checker",
    category: "GST & Compliance",
    description:
      "Verify any 15-digit Indian GSTIN using official Mod-36 check-digit math and instantly extract state jurisdiction and PAN.",
    seoTitle: "Free GSTIN Checker & Format Validator (Extract State & PAN) | MyShop",
    seoDescription:
      "Validate any 15-character Indian GST number format and check digit instantly in your browser, and see state code and embedded PAN.",
    keywords: ["gstin checker", "gst number validator", "check gstin state code"],
    faqs: [
      {
        q: "What does the 15-digit GSTIN check verify?",
        a: "It validates the 2-digit state code, 10-character PAN, entity number, 'Z' default, and verifies the 15th Mod-36 checksum character mathematically.",
      },
      {
        q: "How does state code help with GST billing?",
        a: "Comparing your store's 2-digit state code (e.g., 33 for Tamil Nadu) against the buyer's tells you whether to charge CGST+SGST or IGST.",
      },
    ],
  },
  {
    slug: "hsn-code-finder",
    name: "Retail & Grocery HSN / SAC Code Finder",
    shortTitle: "HSN Code Finder",
    category: "GST & Compliance",
    description:
      "Search common Indian kirana, supermarket, bakery, pharmacy, hardware, and apparel HSN & SAC headings with typical GST slabs.",
    seoTitle: "Grocery & Retail HSN Code Finder (Rice, Dal, Oil, Biscuits & More) | MyShop",
    seoDescription:
      "Search HSN and SAC codes for common grocery, kirana, bakery, pharmacy, and hardware items with 1-click copy.",
    keywords: ["hsn code finder", "grocery hsn code list", "kirana items hsn code"],
    faqs: [
      {
        q: "How many HSN digits are required on shop GST invoices?",
        a: "Businesses with turnover up to ₹5 crore must show at least 4-digit HSN codes on B2B invoices (6 digits above ₹5 crore).",
      },
      {
        q: "Can I store HSN codes on products in MyShop?",
        a: "Yes. Every product record in MyShop includes an HSN Code field and tax percentage.",
      },
    ],
  },
  {
    slug: "barcode-generator",
    name: "Code 128 & EAN-13 Barcode Sticker Generator",
    shortTitle: "Barcode Label Maker",
    category: "Labels & Inventory",
    description:
      "Generate crisp Code 128 or EAN-13 barcode labels with product name and price—formatted for A4 thermal or sticker sheet printing.",
    seoTitle: "Free Barcode Generator Online (Code 128 & EAN-13 A4 Labels) | MyShop",
    seoDescription:
      "Create and print custom Code 128 and EAN-13 barcode labels with item name and MRP on A4 sheets for loose kirana, bakery, or gift items.",
    keywords: ["free barcode generator online", "code 128 label printer", "kirana loose item barcode maker"],
    faqs: [
      {
        q: "Should I use Code 128 or EAN-13 for loose shop items?",
        a: "Use Code 128 for your own internal SKUs (like RICE-5KG or CAKE-01). Official EAN-13 numbers for branded retail distribution are issued by GS1.",
      },
      {
        q: "Will MyShop's phone camera scanner read these labels?",
        a: "Yes. Both MyShop's built-in Android camera scanner and standard USB/Bluetooth laser scanners read Code 128 and EAN-13 instantly.",
      },
    ],
  },
  {
    slug: "profit-margin-calculator",
    name: "Retail Profit Margin, Markup & Reorder Calculator",
    shortTitle: "Margin & Reorder Calc",
    category: "Pricing & Margin",
    description:
      "Calculate real profit margin %, markup %, double-discount net price, and safe stock reorder point for fast-moving grocery items.",
    seoTitle: "Retail Profit Margin, Markup & Stock Reorder Calculator | MyShop",
    seoDescription:
      "Free kirana profit margin, markup, discount, and stock reorder level calculator to prevent dead stock and underpriced sales.",
    keywords: ["profit margin calculator retail", "kirana margin vs markup", "reorder point calculator"],
    faqs: [
      {
        q: "What is the difference between Margin % and Markup %?",
        a: "Margin is Profit divided by Selling Price (e.g., ₹20 profit on ₹100 sale = 20% margin). Markup is Profit divided by Cost Price (₹20 / ₹80 = 25% markup).",
      },
      {
        q: "How is stock reorder point calculated?",
        a: "Reorder Point = (Average Daily Sales × Supplier Delivery Days) + Safety Buffer Stock.",
      },
    ],
  },
];

export function getToolBySlug(slug: string): ToolRegistryItem | undefined {
  return TOOLS_REGISTRY.find((t) => t.slug === slug);
}
