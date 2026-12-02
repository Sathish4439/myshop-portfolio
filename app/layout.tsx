import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_Tamil } from "next/font/google";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileStickyInstallBar from "@/components/MobileStickyInstallBar";
import FloatingSupportWidget from "@/components/FloatingSupportWidget";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoSansTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-tamil",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#006c49",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://myshop.sathishdev.in"),
  title: "Free Grocery Billing App — MyShop Offline Kirana POS",
  description:
    "Free offline Android grocery billing app with phone camera barcode scanner, Bluetooth thermal receipts, and WhatsApp khata for kirana & maligai shops.",
  keywords: [
    "மளிகைக் கடை பில்லிங் ஆப்",
    "maligai kadai billing app",
    "grocery billing app",
    "kirana billing app free",
    "offline billing app android",
    "kirana pos software",
    "free grocery pos app india",
    "grocery billing app tamil",
    "tamil nadu grocery billing app",
    "free maligai pos software",
    "bluetooth thermal printer billing app",
    "phone camera barcode scanner pos",
    "customer credit khata app",
    "provision store billing app",
    "phone as a pos",
    "myshop pos tamil"
  ],
  authors: [{ name: "MyShop Team", url: "https://myshop.sathishdev.in" }],
  creator: "MyShop",
  publisher: "MyShop",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://myshop.sathishdev.in",
    siteName: "MyShop POS",
    title: "Free Grocery Billing App — MyShop Offline Kirana POS",
    description:
      "Free offline Android grocery billing app with phone camera barcode scanner, Bluetooth thermal receipts, and WhatsApp khata for kirana & maligai shops.",
    images: [
      {
        url: "https://myshop.sathishdev.in/images/screen-dashboard.png",
        width: 1200,
        height: 630,
        alt: "MyShop Grocery Billing App Dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Grocery Billing App — MyShop Offline Kirana POS",
    description:
      "Free offline Android grocery billing app with phone camera barcode scanner, Bluetooth thermal receipts, and WhatsApp khata.",
    images: ["https://myshop.sathishdev.in/images/screen-dashboard.png"],
  },
  alternates: {
    canonical: "https://myshop.sathishdev.in",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/images/app-logo.png", type: "image/png" },
    ],
    apple: [
      { url: "/images/app-logo.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  verification: {
    google: "google9c6a341969d73685",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "MyShop - Grocery Billing & POS",
    "operatingSystem": "Android 6.0+",
    "applicationCategory": "BusinessApplication",
    "applicationSubCategory": "GroceryBillingApp",
    "description": "Free offline grocery billing POS app for Android. Turn your phone into a billing machine for kirana, maligai kadai, and provision stores. Camera barcode scanning, Bluetooth thermal printing, digital khata, WhatsApp reminders.",
    "featureList": [
      "100% offline billing without internet",
      "Camera barcode scanner",
      "Bluetooth thermal receipt printing",
      "Digital customer khata and udhaar tracking",
      "WhatsApp payment reminders",
      "Real-time inventory management",
      "Low-stock alerts",
      "Daily sales and profit reports",
      "Cash and UPI payment modes",
      "Multiple shop support"
    ],
    "screenshot": [
      "https://myshop.sathishdev.in/images/screen-pos-billing.png",
      "https://myshop.sathishdev.in/images/screen-dashboard.png",
      "https://myshop.sathishdev.in/images/screen-inventory.png",
      "https://myshop.sathishdev.in/images/screen-khata.png",
      "https://myshop.sathishdev.in/images/screen-receipt.png"
    ],
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "INR",
    },
    "installUrl": "https://play.google.com/store/apps/details?id=com.sathishdev.myshop",
    "downloadUrl": "https://play.google.com/store/apps/details?id=com.sathishdev.myshop",
    "image": "https://myshop.sathishdev.in/images/app-logo.png",
    "url": "https://myshop.sathishdev.in",
    "author": {
      "@type": "Person",
      "name": "Sathish G",
      "url": "https://www.sathishdev.in",
    },
    "creator": {
      "@type": "Person",
      "name": "Sathish G",
      "url": "https://www.sathishdev.in",
    },
  };

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "MyShop",
    "url": "https://myshop.sathishdev.in",
    "logo": "https://myshop.sathishdev.in/images/app-logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-94882-50293",
      "contactType": "customer support",
      "areaServed": "IN",
      "availableLanguage": ["English", "Tamil"]
    },
    "sameAs": [
      "https://www.sathishdev.in/work/myshop-pos",
      "https://www.sathishdev.in",
      "https://play.google.com/store/apps/details?id=com.sathishdev.myshop",
      "https://www.instagram.com/myshop.billing/",
    ],
  };

  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "MyShop POS",
    "url": "https://myshop.sathishdev.in",
    "description": "Free offline grocery billing POS app for Android",
    "inLanguage": ["en-IN", "ta"],
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://myshop.sathishdev.in/?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Does MyShop billing work 100% without internet?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. MyShop is built offline-first using local SQLite database storage on your phone. You can create bills, scan product barcodes, print receipts, and manage customer credit completely offline without mobile data or Wi-Fi."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to buy a separate barcode scanner machine?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. MyShop uses your Android phone's built-in camera as a high-speed barcode scanner. It detects standard grocery barcodes in 0.2 seconds and auto-adds items into the cart, saving you ₹3,000+ on external hardware."
        }
      },
      {
        "@type": "Question",
        "name": "Is MyShop free or is there a paid plan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "MyShop offers a Free Counter plan (₹0 forever) with offline POS billing, phone camera barcode scanning, Bluetooth thermal receipt printing, and customer khata with WhatsApp reminders. An optional MyShop Pro plan (₹49/month or ₹490/year with a 30-day free trial) adds automatic cloud backup, detailed Profit & Loss analytics, batch expiry alerts, and priority support."
        }
      },
      {
        "@type": "Question",
        "name": "Which Bluetooth thermal printers are compatible with MyShop?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "MyShop supports all standard 58mm (2-inch) and 80mm (3-inch) ESC/POS Bluetooth thermal printers, including popular models from TVS, Everycom, NGX, POSIFLEX, and HOIN."
        }
      },
      {
        "@type": "Question",
        "name": "How does the WhatsApp Customer Khata feature work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "When a customer buys on credit (udhaar), you can record it in their digital ledger. With a single tap on 'Remind', MyShop opens a pre-composed WhatsApp message with their pending balance ready to send."
        }
      },
      {
        "@type": "Question",
        "name": "Can I print my shop name and logo on the bill?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. In the Settings tab, you can enter your shop name, contact number, address, and GSTIN. You can also upload your shop logo to print on every receipt."
        }
      }
    ]
  };

  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${notoSansTamil.variable}`}>
      <head>
        <meta name="google-play-app" content="app-id=com.sathishdev.myshop" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col justify-between antialiased selection:bg-emerald-500 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-emerald-700 focus:text-white focus:font-black focus:text-xs focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1 pb-16 md:pb-0">{children}</main>
        <Footer />
        <MobileStickyInstallBar />
        <FloatingSupportWidget />
        {/* Google Analytics 4 (loaded only when NEXT_PUBLIC_GA_ID is configured) */}
        {process.env.NEXT_PUBLIC_GA_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
