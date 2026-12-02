import { buildTradeMetadata, renderTradePage } from "@/lib/seoRoutes";
export const metadata = buildTradeMetadata("medical-store-billing-app");
export default function Page() { return renderTradePage("medical-store-billing-app"); }
