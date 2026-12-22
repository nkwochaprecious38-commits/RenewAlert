import Link from "next/link";
import { Cta, Faq, Head, Strip } from "@/components/site/blocks";
import { PLANS } from "@/lib/plans";

export const metadata = { title: "Pricing" };

export default function Page() {
  return (
    <>
      <section className="sec grid-lines bg-[radial-gradient(60%_80%_at_0_0,#2b2370,transparent)]"><div className="wrap">
        <p className="eyebrow">RenewAlert Pricing</p><h1 className="h1 max-w-xl">Clear pricing that grows with your contracts</h1>
        <div className="bar mt-6 max-w-xl"><p className="lead">Start free with three contracts. Upgrade when you need more room, more people or more AI.</p></div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">{PLANS.map((p) => (
          <article key={p.id} className={`glass flex flex-col p-7 ${p.id === "growth" ? "!border-accent" : ""}`}>
            <h2 className="text-2xl font-bold">{p.name}</h2><p className="mt-2 min-h-12 text-white/80">{p.blurb}</p>
            <p className="my-5 text-5xl font-bold">${p.price}<span className="text-base font-normal text-white/70"> /month</span></p>
            <ul className="check mb-7 flex-1 text-[15px]"><li>{p.contracts.toLocaleString("en-US")} contracts</li><li>{p.seats} team members</li><li>{p.ai.toLocaleString("en-US")} AI actions a month</li>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <Link href="/get-started?next=/app/billing" className={p.id === "growth" ? "cta" : "cta-v"}>Get started with {p.name}</Link>
          </article>
        ))}</div>
      </div></section>
      <Strip />
      <section className="sec bg-ember"><div className="wrap"><Head accent="What decides your plan?" className="max-w-2xl" />
        <p className="lead mt-6 max-w-3xl md:pl-9">Three things: how many contracts you keep, how many colleagues need access and how often you use AI each month. Choose by the one you will reach first; you can move up at any time.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">{[["Contracts", "Every record in your repository counts, whether or not it has a file."], ["People", "Each member or pending invitation takes a seat."], ["AI actions", "One analysis, suggestion or question is one action. The count resets monthly."]].map(([t, d]) => <div key={t} className="glass p-7"><h3 className="text-2xl">{t}</h3><p className="mt-3 leading-7 text-white/85">{d}</p></div>)}</div>
      </div></section>
      <section className="sec bg-photo text-center"><div className="wrap"><h2 className="h3">One missed renewal can cost more than a year of tracking.</h2><p className="mt-4 text-white/85">Check your largest auto-renewing agreement and compare.</p></div></section>
      <Faq items={[["Is there a free plan?", "Yes: 3 contracts, 2 people and 5 AI actions a month, with no card."], ["How do I upgrade?", "Sign in, open Billing and choose a plan. Payment is handled by Stripe, and the plan changes once Stripe confirms it."], ["Are there hidden fees?", "The listed price is the plan price. Stripe shows the final amount before you pay."], ["Can I start small and move up?", "Yes. Your data stays where it is."], ["How do I cancel?", "Contact us and we will cancel the subscription."]]} />
      <Cta />
    </>
  );
}
