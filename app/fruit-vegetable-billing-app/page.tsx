import { buildTradeMetadata, renderTradePage } from "@/lib/seoRoutes";
export const metadata = buildTradeMetadata("fruit-vegetable-billing-app");
export default function Page() { return renderTradePage("fruit-vegetable-billing-app"); }
