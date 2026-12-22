import { Cta, Scenarios } from "@/components/site/blocks";
import { Doc } from "@/components/site/simple";

export const metadata = { title: "Why RenewAlert" };

export default function Page() {
  return <><Doc title="Why RenewAlert" sections={[["It starts from the deadline", "Most tools file a document and stop. RenewAlert asks when you must act and ranks your agreements by that day."], ["The whole path in one place", "Requests, drafts, approvals, signatures and renewals share one workspace, so context is not lost between them."], ["AI where it helps, not where it guesses", "AI reads and suggests. Dates are calculated by tested code and your entries are never overwritten."], ["Sized for real teams", "Start free and invite people as you need them. There is no implementation project."]]} /><Scenarios /><Cta /></>;
}
