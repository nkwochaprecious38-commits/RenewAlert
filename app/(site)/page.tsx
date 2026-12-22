import Link from "next/link";
import { Cta, Head, Scenarios, Strip } from "@/components/site/blocks";
import { Tabs } from "@/components/site/tabs";
import { ARTICLES } from "@/content/library";

const TEAMS = [
  ["§", "Legal", "Keep every agreement findable, with the same standard applied to each one. Search the full text, see who owns what, and walk into the next audit, negotiation or board question prepared.", "/solutions/legal"],
  ["⛁", "Procurement", "Go into each supplier renewal with leverage. See the term, value, notice window and history of the relationship while there is still time to renegotiate or walk away.", "/solutions/procurement"],
  ["$", "Finance", "Stop chasing numbers across inboxes. Committed value, renewal timing and auto-renewal exposure sit in one register you can export for forecasting.", "/solutions/finance"],
  ["↗", "Sales", "Keep revenue moving without skipping controls. Start from approved templates, route exceptions to an approver and send the final version for signature.", "/solutions/sales"],
];
const NUMBERS = [["6", "reminder points ahead of every notice deadline"], ["3", "file formats read: PDF, Word and plain text"], ["4", "access roles, from owner to view-only"]];

export default function Home() {
  return (
    <>
      <section className="border-y border-white/10 bg-[radial-gradient(50%_90%_at_50%_0,#1a1566,transparent)] py-16 text-center md:py-24">
        <div className="wrap">
          <p className="mb-5 flex justify-center gap-6 text-sm font-semibold text-white/75"><span>Contract repository</span><span aria-hidden className="border-l border-white/30" /><span>Renewal alerts</span></p>
          <h1 className="h1 mx-auto max-w-3xl">Contract Management Software That Speaks Up Before a Deadline Does.</h1>
          <Link href="/get-started" className="cta-pill mt-8">Get started</Link>
        </div>
      </section>
      <Strip />
      <section className="sec grid-lines bg-warm">
        <div className="wrap">
          <Head eyebrow="Built for legal teams and the rest of the business" accent="Put every agreement" rest="to work for the whole company" className="max-w-3xl" />
          <p className="lead mt-6 max-w-3xl md:pl-9">Contracts are where your company promises money, time and performance. <strong>RenewAlert keeps each agreement, and the work around it, in one shared home so every team can act on it.</strong> Requests get owners, drafts get approvals, signatures get tracked and deadlines stop arriving as surprises.</p>
          <Link href="/get-started" className="cta-v mt-7 md:ml-9">Get started →</Link>
          <div className="relative mt-14 grid gap-6 md:grid-cols-2 md:gap-x-44">
            <img src="/logo.svg" alt="" width={90} height={90} className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block" />
            {TEAMS.map(([icon, name, text, href]) => (
              <article key={name} className="glass !border-accent/30 p-7 md:p-9">
                <h3 className="flex items-center gap-4 text-[28px]"><span aria-hidden className="text-accent">{icon}</span>{name}</h3>
                <p className="mt-4 leading-8">{text}</p><Link href={href} className="more mt-4">Explore {name} solutions</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-violet py-14 text-center">
        <p className="text-sm text-white/80">Works with</p>
        <ul className="wrap mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-2xl font-bold text-white/70">{["Google Calendar", "Outlook", "Word", "Excel", "Google Sheets", "Stripe", "Gemini"].map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
      <section className="sec bg-photo text-center">
        <div className="wrap">
          <h2 className="text-3xl">Built so nothing renews by accident</h2><p className="text-2xl italic">(here is exactly how)</p>
          <dl className="mt-10 grid gap-8 md:grid-cols-3">{NUMBERS.map(([n, t]) => <div key={t}><dd className="text-6xl font-light">{n}</dd><dt className="mx-auto mt-3 max-w-[14rem] text-white/85">{t}</dt></div>)}</dl>
          <div className="mt-10 flex flex-wrap justify-center gap-3"><Link href="/products" className="cta">See the platform</Link><Link href="/get-started" className="cta-v">Get started</Link></div>
        </div>
      </section>
      <section className="sec grid-lines bg-ember">
        <div className="wrap"><Head eyebrow="Platform Capabilities" accent="Strong at the core. Consistent where you need control." rest="Flexible where teams need speed." className="max-w-4xl" /><Tabs /></div>
      </section>
      <Scenarios />
      <section className="sec grid-lines bg-dusk">
        <div className="wrap">
          <Head eyebrow="Resources" accent="" rest="Guides to help every agreement work harder." className="max-w-2xl" />
          <Link href="/library" className="cta mt-6 md:ml-9">See all resources</Link>
          <div className="mt-10 grid gap-5 md:grid-cols-3">{ARTICLES.slice(0, 3).map((a, i) => (
            <article key={a.slug} className="glass overflow-hidden">
              <div aria-hidden className={`grid h-44 place-items-center text-7xl ${["bg-gradient-to-br from-brand to-[#9b7bff]", "bg-gradient-to-br from-accent to-[#7a2f9b]", "bg-gradient-to-br from-[#231b5a] to-brand"][i]}`}>{a.icon}</div>
              <div className="p-5"><h3 className="text-xl">{a.title}</h3><p className="mt-3 line-clamp-4 leading-7 text-white/80">{a.summary}</p><Link href={`/library/${a.slug}`} className="more mt-5">Read the guide</Link></div>
            </article>
          ))}</div>
        </div>
      </section>
      <Cta title="An agreement is a start. Follow-through is the result." sub="Now is a good time to find out what renews next." />
    </>
  );
}
