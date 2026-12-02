import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TOOLS_REGISTRY, getToolBySlug } from "@/data/tools";
import { buildPageMetadata } from "@/lib/seo";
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
  return buildPageMetadata({
    title: tool.seoTitle,
    description: tool.seoDescription,
    keywords: tool.keywords,
    path: `/tools/${tool.slug}`,
  });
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
