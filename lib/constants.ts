/**
 * Centralized brand, app store, support, and pricing constants for MyShop POS website.
 * Keep in sync with `myshop/lib/core/config/app_config.dart` and backend plan configs.
 */

export const SITE_URL = "https://myshop.sathishdev.in";
export const DEFAULT_OG_IMAGES = [
  {
    url: `${SITE_URL}/images/screen-dashboard.png`,
    width: 1200,
    height: 630,
    alt: "MyShop Billing & POS — Offline Android Kirana & Grocery Billing App",
  },
];
export const APP_PACKAGE_ID = "com.sathishdev.myshop";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.sathishdev.myshop";
export const INSTAGRAM_URL = "https://www.instagram.com/myshop.billing/";
export const PORTFOLIO_URL = "https://www.sathishdev.in";

export const SUPPORT_PHONE_E164 = "+919488250293";
export const SUPPORT_PHONE_DISPLAY = "+91 94882 50293";
export const SUPPORT_EMAIL = "sathishg.dev@gmail.com";
export const SUPPORT_WHATSAPP_URL =
  "https://wa.me/919488250293?text=Hi%20MyShop%20Team%2C%20I%20need%20help%20with%20my%20grocery%20billing%20app";

export interface PricingTier {
  id: "free" | "pro";
  name: string;
  tamilName: string;
  badge: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  yearlyMonthlyEquivalent: string;
  yearlySavingsLabel: string;
  ctaLabel: string;
  highlighted?: boolean;
  includes: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "free",
    name: "Free Counter",
    tamilName: "இலவச திட்டம்",
    badge: "Free Forever",
    tagline: "Everything you need to run your store counter every day, 100% offline.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    yearlyMonthlyEquivalent: "₹0 / month forever",
    yearlySavingsLabel: "No credit card required",
    ctaLabel: "Download Free on Google Play",
    includes: [
      "100% Offline POS Billing (Local SQLite)",
      "Phone Camera Barcode Scanner (₹0 Hardware)",
      "58mm & 80mm Bluetooth Thermal Receipt Print",
      "Digital Customer Khata (Udhaar) & WhatsApp Reminders",
      "Smart Weight & ₹-Amount Loose Item Billing",
      "Low-Stock Alerts & CSV / Excel Bulk Import",
    ],
  },
  {
    id: "pro",
    name: "MyShop Pro",
    tamilName: "Pro திட்டம்",
    badge: "30-Day Free Trial",
    tagline: "Cloud backup, detailed profit analytics, batch expiry & multi-counter scale.",
    monthlyPrice: 49,
    yearlyPrice: 490,
    yearlyMonthlyEquivalent: "≈ ₹41 / month billed yearly",
    yearlySavingsLabel: "Save 17% (2 Months Free)",
    ctaLabel: "Start 30-Day Free Pro Trial",
    highlighted: true,
    includes: [
      "Everything in Free Counter, plus:",
      "Automatic Encrypted Cloud Sync & Backup",
      "Profit & Loss Analytics, Margin & Expense Reports",
      "Batch & Expiry Alerts (FIFO Shelf Tracking)",
      "Supplier Ledgers, Purchase Bills & Reorder Insights",
      "Priority Phone & WhatsApp Support (+91 94882 50293)",
    ],
  },
];
