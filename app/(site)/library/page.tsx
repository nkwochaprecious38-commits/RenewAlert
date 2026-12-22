import Link from "next/link";
import { Cta } from "@/components/site/blocks";
import { ARTICLES } from "@/content/library";

export const metadata = { title: "Library" };

export default function Page() {
  return (
    <>
      <section className="sec grid-lines bg-warm"><div className="wrap"><h1 className="h1">The RenewAlert Library</h1><p className="lead mt-4">Short, practical guides to contracts, deadlines and signatures.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">{ARTICLES.map((a) => <Link key={a.slug} href={`/library/${a.slug}`} className="glass overflow-hidden hover:border-accent"><div aria-hidden className="grid h-36 place-items-center bg-gradient-to-br from-brand to-[#231b5a] text-6xl">{a.icon}</div><div className="p-5"><h2 className="text-xl">{a.title}</h2><p className="mt-3 text-white/80">{a.summary}</p><span className="more mt-4">Read the guide</span></div></Link>)}</div>
      </div></section>
      <Cta />
    </>
  );
}
