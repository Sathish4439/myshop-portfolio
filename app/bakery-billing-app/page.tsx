import { buildTradeMetadata, renderTradePage } from "@/lib/seoRoutes";
export const metadata = buildTradeMetadata("bakery-billing-app");
export default function Page() { return renderTradePage("bakery-billing-app"); }
