import Link from "next/link";
import type { ReactNode } from "react";

/** Abstract feature artwork. Shows capability names only, never sample data. */
export function Art({ prompt, chips, lines }: { prompt: string; chips: string[]; lines: string[] }) {
  return (
    <div aria-hidden className="relative overflow-hidden rounded-xl bg-gradient-to-b from-[#1b1446] via-[#4b3a8f] to-[#c0583a] p-6 sm:p-8">
      <p className="ml-auto w-fit max-w-[85%] rounded-lg bg-brand px-4 py-2 text-sm">{prompt}</p>
      <div className="mt-5 flex gap-3">
        <div className="hidden space-y-2 sm:block">{chips.map((c, i) => <span key={c} className={`block rounded-full px-3 py-1 text-xs font-semibold text-ink ${i === 1 ? "bg-[#d9d5ff]" : "bg-white"}`}>{c}</span>)}</div>
        <ul className="flex-1 space-y-2 rounded-lg bg-white p-4 text-ink shadow-[0_0_40px_rgba(109,98,232,.8)]">
          {lines.map((l, i) => <li key={l} className="flex items-center gap-3 rounded-md border border-line px-3 py-2 text-xs font-semibold"><span className={`h-2.5 w-2.5 rounded-full ${i % 3 === 0 ? "bg-accent" : "bg-brand"}`} />{l}</li>)}
        </ul>
      </div>
    </div>
  );
}

export function Strip({ items }: { items?: string[] }) {
  const list = items ?? ["PDF", "Microsoft Word", "Plain text", "CSV export", "Google Calendar", "Outlook", "Apple Calendar", "Stripe", "Google Gemini"];
  return (
    <div className="grid-lines overflow-hidden bg-gradient-to-r from-[#070c3d] via-[#00032b] to-[#00001f] py-10">
      <ul className="marquee">{[...list, ...list].map((i, n) => <li key={n} aria-hidden={n >= list.length} className="whitespace-nowrap px-10 text-xl font-bold text-white/55">{i}</li>)}</ul>
    </div>
  );
}

export function Head({ eyebrow, accent, rest, className = "" }: { eyebrow?: string; accent: string; rest?: string; className?: string }) {
  return (
    <div className={className}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <div className="bar"><h2 className="h2"><span className="hl">{accent}</span> {rest}</h2></div>
    </div>
  );
}

export function Faq({ items, title = "Frequently Asked Questions" }: { items: [string, string][]; title?: string }) {
  return (
    <section className="sec grid-lines">
      <div className="wrap">
        <Head eyebrow="Frequently Asked Questions" accent={title === "Frequently Asked Questions" ? "Common" : "Before you start,"} rest={title === "Frequently Asked Questions" ? "questions" : "you probably have some questions."} className="max-w-xl" />
        <div className="faq mt-8 max-w-3xl">{items.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div>
    </section>
  );
}

export function Cta({ title = "Every agreement has a date. Make sure you see it coming.", sub = "Set up your workspace and add your first contract today." }) {
  return (
    <section className="sec bg-dusk text-center">
      <div className="wrap"><h2 className="h2">{title}</h2><p className="lead mt-4">{sub}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3"><Link href="/get-started" className="cta-v">Get started →</Link><Link href="/sign-in" className="cta-line">Sign in</Link></div>
      </div>
    </section>
  );
}

export function Hero({ eyebrow, title, intro, art, center = false, children }: { eyebrow: string; title: ReactNode; intro: string; art?: ReactNode; center?: boolean; children?: ReactNode }) {
  return (
    <section className="sec grid-lines bg-[radial-gradient(60%_80%_at_0_0,#2b2370,transparent),radial-gradient(50%_70%_at_100%_100%,rgb(120_45_40/.6),transparent)]">
      <div className={`wrap ${center ? "text-center" : "grid items-center gap-12 lg:grid-cols-2"}`}>
        <div className={center ? "mx-auto max-w-3xl" : ""}>
          <p className="eyebrow">{eyebrow}</p><h1 className="h1">{title}</h1><p className="lead mt-5">{intro}</p>
          <div className={`mt-7 flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}><Link href="/get-started" className="cta">Get started</Link><Link href="/sign-in" className="cta-line">Sign in</Link></div>
          {children}
        </div>
        {art && <div className={center ? "mx-auto mt-12 max-w-xl text-left" : ""}>{art}</div>}
      </div>
    </section>
  );
}

const SCENARIOS = [
  ["The renewal that used to slip", "A subscription renews on its own unless someone objects in time. RenewAlert works out the last day to object and reminds the owner as it approaches.", "Renewal management", "/contract-intelligence/contract-renewal-management-software"],
  ["The question from leadership", "Someone asks what the company has committed to with a supplier. Search the repository or ask the assistant, then open the agreement to confirm.", "Contract repository", "/contract-repository"],
  ["The agreement waiting on a signature", "Start from a template, collect an approval, share a signing link and watch the status change when the other side responds.", "E-signature", "/e-signature-software"],
];
export function Scenarios() {
  return (
    <section className="sec bg-photo">
      <div className="wrap">
        <h2 className="h2 text-center">Built for the moments that cost money.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">{SCENARIOS.map(([t, d, l, h]) => (
          <article key={t} className="glass flex flex-col p-7"><span aria-hidden className="self-end text-6xl leading-8 text-accent">”</span><h3 className="text-2xl leading-8">{t}</h3><p className="mt-4 flex-1 leading-7 text-white/85">{d}</p><Link href={h} className="more mt-6 self-start">{l}</Link></article>
        ))}</div>
        <ul className="mt-10 flex flex-wrap justify-center gap-4">{["Notice-date alerts", "Role-based access", "Approval trail", "Version history", "Calendar export", "CSV export"].map((b) => (
          <li key={b} className="grid h-24 w-24 place-items-center rounded-b-full rounded-t-lg border-t-4 border-accent bg-white p-2 text-center text-xs font-bold text-ink">{b}</li>
        ))}</ul>
      </div>
    </section>
  );
}
