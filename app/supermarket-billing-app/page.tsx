import { buildTradeMetadata, renderTradePage } from "@/lib/seoRoutes";
export const metadata = buildTradeMetadata("supermarket-billing-app");
export default function Page() { return renderTradePage("supermarket-billing-app"); }
