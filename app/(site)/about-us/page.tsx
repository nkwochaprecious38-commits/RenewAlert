import Link from "next/link";
import { Art, Cta, Hero } from "@/components/site/blocks";

export const metadata = { title: "About us" };

export default function Page() {
  return (
    <div className="bg-[#231b5a]">
      <Hero eyebrow="About RenewAlert" title="We build the reminder you wish you had had" intro="RenewAlert exists because agreements are easy to sign and easy to forget. We make the dates, documents and decisions around them hard to miss." art={<Art prompt="What are we here to do?" chips={["Keep", "Warn", "Act"]} lines={["One place for agreements", "Deadlines people see", "Decisions on the record"]} />} />
      <section className="sec bg-night"><div className="wrap"><h2 className="h3">Built for practical contract management</h2><p className="mt-4 max-w-3xl leading-8 text-white/85">The product covers intake, drafting, approval, signature, storage and renewal. Automation does the reading and the counting; people make the calls.</p>
        <h2 className="h3 mt-16 text-center">Our principles</h2><div className="mt-8 grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">{[["Say what is true", "No invented certainty, in the product or about it."], ["Dates are exact", "Code calculates deadlines, the same way every time."], ["You stay in charge", "Suggestions never rewrite your documents."], ["Simple wins", "A tool nobody opens protects nobody."]].map(([t, d]) => <div key={t}><span aria-hidden className="text-2xl text-accent">▲</span><h3 className="mt-2 font-bold">{t}</h3><p className="mt-2 text-sm text-white/80">{d}</p></div>)}</div></div></section>
      <section className="sec text-center"><div className="wrap"><h2 className="h3">Talk to us</h2><p className="mt-3">Questions, partnership ideas or feedback are all welcome.</p><Link href="/contact" className="cta mt-6">Contact us</Link></div></section>
      <Cta />
    </div>
  );
}
