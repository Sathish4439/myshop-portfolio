import { buildCompetitorMetadata, renderCompetitorPage } from "@/lib/seoRoutes";
export const metadata = buildCompetitorMetadata("khatabook-alternative");
export default function Page() { return renderCompetitorPage("khatabook-alternative"); }
