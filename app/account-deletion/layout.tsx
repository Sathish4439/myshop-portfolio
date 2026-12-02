import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Account Deletion • MyShop POS",
  description:
    "Data and account deletion portal for MyShop Grocery Billing & POS app.",
  path: "/account-deletion",
  robots: {
    index: false,
    follow: false,
  },
});

export default function AccountDeletionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
