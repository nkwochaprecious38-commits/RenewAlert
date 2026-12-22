import { Art, Cta, Faq, Head, Hero, Scenarios, Strip } from "@/components/site/blocks";
import { Tabs } from "@/components/site/tabs";

export const metadata = { title: "Platform overview" };

export default function Page() {
  return (
    <>
      <Hero center eyebrow="Contract Lifecycle Management Software" title={<span className="hl">Turn your contract pile into a plan</span>}
        intro="A business runs on more agreements than anyone can hold in their head, and each must be requested, drafted, approved, signed and then watched. RenewAlert covers that path in one workspace."
        art={<Art prompt="Show contracts ending in the next 90 days" chips={["Request", "Draft", "Sign"]} lines={["Repository", "Renewal timeline", "Approvals", "Signing links"]} />} />
      <Strip />
      <section className="sec bg-warm"><div className="wrap grid gap-12 lg:grid-cols-2">
        <Art prompt="What did we sign last month?" chips={["Search", "Ask", "Export"]} lines={["Full-text search", "Ask AI", "Portfolio reports", "CSV export"]} />
        <div><Head eyebrow="The complete lifecycle" accent="Every agreement connected." rest="Every handoff clearer." /><p className="lead mt-6 md:pl-9">When requests, drafts, approvals, signed copies and renewal dates live apart, each handoff loses context. <strong>RenewAlert links the work before signature with the facts after it</strong>, so teams move sooner and see obligations coming.</p></div>
      </div></section>
      <section className="sec bg-photo text-center"><div className="wrap"><h2 className="text-3xl">What you get on day one</h2><dl className="mt-10 grid gap-8 md:grid-cols-3">{[["$0", "to start on the free plan"], ["2", "starter templates ready to use"], ["6", "reminder points per notice deadline"]].map(([n, t]) => <div key={t}><dd className="text-6xl font-light">{n}</dd><dt className="mt-2">{t}</dt></div>)}</dl></div></section>
      <section className="sec bg-ember"><div className="wrap"><Head eyebrow="Platform Capabilities" accent="Strong at the core. Consistent where you need control." rest="Flexible where teams need speed." className="max-w-4xl" /><Tabs /></div></section>
      <Scenarios />
      <section className="sec"><div className="wrap"><Head eyebrow="Protecting your most sensitive records" accent="Security and access controls" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{[["Workspace isolation", "Database row-level security"], ["Private files", "Expiring download links"], ["Roles", "Owner to view-only"], ["Signing links", "Long random tokens"]].map(([t, d]) => <div key={t} className="glass p-6 text-center"><p className="font-bold">{t}</p><p className="mt-2 text-sm text-white/70">{d}</p></div>)}</div>
      </div></section>
      <Faq title="Questions" items={[["What should contract software do for a small team?", "Keep documents findable, make deadlines visible and get agreements signed without extra tools."], ["How does it prevent missed renewals?", "By calculating the last day to give notice and reminding you as it approaches."], ["Can it automate approvals?", "You can request approval from named colleagues; drafts awaiting a decision cannot be sent."], ["Do I need AI to use it?", "No. Storage, reminders, drafting, approval and signature all work without it."], ["Can I import existing contracts?", "Upload them one at a time, or record the dates without files."]]} />
      <Cta />
    </>
  );
}
