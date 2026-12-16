import Report from "../_proposal/Report";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "App Proposal & Audit | Orchid AI",
  description: "Hizmedia's audit and proposal for Orchid AI: the Orchid Field app for iPhone and Android, with a redesigned orchidcrm.ai included.",
  path: "/proposal",
});

export default function ProposalPage() {
  return <Report />;
}
