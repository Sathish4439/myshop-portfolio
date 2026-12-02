import { buildTradeMetadata, renderTradePage } from "@/lib/seoRoutes";
export const metadata = buildTradeMetadata("wholesale-distributor-billing-app");
export default function Page() { return renderTradePage("wholesale-distributor-billing-app"); }
