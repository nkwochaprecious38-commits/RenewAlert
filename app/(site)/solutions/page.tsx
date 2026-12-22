import Link from "next/link";
import { Cta } from "@/components/site/blocks";
import { SOLUTIONS } from "@/content/solutions";

export const metadata = { title: "Solutions" };

export default function Page() {
  return (
    <>
      <section className="sec grid-lines bg-warm"><div className="wrap"><h1 className="h1">Solutions for every team that signs things</h1>
        <div className="mt-10 grid gap-5 md:grid-cols-3">{Object.entries(SOLUTIONS).map(([k, s]) => <Link key={k} href={`/solutions/${k}`} className="glass p-6 hover:border-accent"><h2 className="text-2xl">{s.name}</h2><p className="mt-3 text-white/80">{s.intro}</p><span className="more mt-4">Explore</span></Link>)}</div>
      </div></section>
      <Cta />
    </>
  );
}
