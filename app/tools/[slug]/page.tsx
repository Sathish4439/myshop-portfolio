import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TOOLS_REGISTRY, getToolBySlug } from "@/data/tools";
import { DEFAULT_OG_IMAGES, SITE_URL } from "@/lib/constants";
import ToolShell from "@/components/tools/ToolShell";
import UpiQrTool from "@/components/tools/UpiQrTool";
import InvoiceBuilderTool from "@/components/tools/InvoiceBuilderTool";
import GstCalculatorTool from "@/components/tools/GstCalculatorTool";
import GstinCheckerTool from "@/components/tools/GstinCheckerTool";
import HsnFinderTool from "@/components/tools/HsnFinderTool";
import BarcodeGeneratorTool from "@/components/tools/BarcodeGeneratorTool";
import MarginReorderTool from "@/components/tools/MarginReorderTool";

interface ToolPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return TOOLS_REGISTRY.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: ToolPageProps): Metadata {
  const tool = getToolBySlug(params.slug);
  if (!tool) return {};
  return {
    title: tool.seoTitle,
    description: tool.seoDescription,
    keywords: tool.keywords,
    alternates: {
      canonical: `${SITE_URL}/tools/${tool.slug}`,
    },
    openGraph: {
      title: tool.seoTitle,
      description: tool.seoDescription,
      url: `${SITE_URL}/tools/${tool.slug}`,
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: tool.seoTitle,
      description: tool.seoDescription,
      images: DEFAULT_OG_IMAGES.map((img) => img.url),
    },
  };
}

function renderToolWidget(slug: string) {
  switch (slug) {
    case "upi-qr-code-generator":
      return <UpiQrTool />;
    case "invoice-generator":
      return <InvoiceBuilderTool mode="gst" />;
    case "kirana-bill-format":
      return <InvoiceBuilderTool mode="kirana" />;
    case "gst-calculator":
      return <GstCalculatorTool />;
    case "gstin-checker":
      return <GstinCheckerTool />;
    case "hsn-code-finder":
      return <HsnFinderTool />;
    case "barcode-generator":
      return <BarcodeGeneratorTool />;
    case "profit-margin-calculator":
      return <MarginReorderTool />;
    default:
      return null;
  }
}

export default function ToolDetailPage({ params }: ToolPageProps) {
  const tool = getToolBySlug(params.slug);
  if (!tool) {
    notFound();
  }

  return <ToolShell tool={tool}>{renderToolWidget(tool.slug)}</ToolShell>;
}
