import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Free Grocery POS Demo — Try MyShop Billing Online",
  description:
    "Try MyShop's live grocery POS simulator online. Scan barcodes, build bills, print thermal receipts, and test offline kirana billing.",
  keywords: [
    "grocery billing demo",
    "pos simulator online",
    "kirana billing app demo",
    "try grocery billing app",
    "myshop demo",
  ],
  path: "/demo",
  images: [
    {
      url: `${SITE_URL}/images/screen-pos-billing.png`,
      width: 700,
      height: 1500,
      alt: "MyShop Grocery Billing POS Demo",
    },
  ],
});

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://myshop.sathishdev.in",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Live POS Demo",
        "item": "https://myshop.sathishdev.in/demo",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
