import { buildCompetitorMetadata, renderCompetitorPage } from "@/lib/seoRoutes";
export const metadata = buildCompetitorMetadata("mybillbook-alternative");
export default function Page() { return renderCompetitorPage("mybillbook-alternative"); }
