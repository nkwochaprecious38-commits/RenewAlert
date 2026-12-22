import Link from "next/link";
import { notFound } from "next/navigation";
import { Art, Cta, Faq, Hero, Scenarios, Strip } from "@/components/site/blocks";
import { FEATURES } from "@/content/features";
import { SOLUTIONS } from "@/content/solutions";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => [
  ...Object.keys(FEATURES).map((k) => ({ slug: k.split("/") })),
  ...Object.keys(SOLUTIONS).map((k) => ({ slug: ["solutions", k] })),
];

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = slug[0] === "solutions" ? SOLUTIONS[slug[1]] : FEATURES[slug.join("/")];
  return page ? { title: page.title, description: page.intro } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (slug[0] === "solutions") {
    const s = SOLUTIONS[slug[1]];
    if (!s) notFound();
    const related = Object.entries(SOLUTIONS).filter(([k]) => k !== slug[1]).slice(0, 3);
    return (
      <div className="bg-[#231b5a]">
        <Hero eyebrow={`Solutions · ${s.name}`} title={s.title} intro={s.intro} art={<Art prompt={s.headline} chips={["Find", "Track", "Act"]} lines={s.solve.map((x) => x[0])} />} />
        <section className="sec bg-night text-center"><div className="wrap max-w-3xl"><h2 className="h3">{s.headline}</h2><p className="mt-4 leading-8 text-white/85">{s.body}</p><Link href="/products" className="cta mt-6">Explore the platform</Link></div></section>
        <section className="sec bg-night !pt-0"><div className="wrap max-w-3xl"><h2 className="h3">{s.deeper[0]}</h2><p className="mt-4 leading-8 text-white/85">{s.deeper[1]}</p><p className="mt-4 leading-8 text-white/85">{s.deeper[2]}</p></div></section>
        <section className="sec bg-night"><div className="wrap max-w-4xl"><h2 className="h3 text-center">What can your team solve with RenewAlert?</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">{s.solve.map(([t, d]) => <div key={t} className="flex gap-4"><span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#ffe7d9] font-bold text-accent">{t[0]}</span><div><h3 className="font-bold">{t}</h3><p className="text-white/80">{d}</p></div></div>)}</div>
        </div></section>
        <section className="sec bg-night"><div className="wrap grid items-center gap-10 lg:grid-cols-2"><h2 className="h3">How it plays out for {s.name.toLowerCase()}</h2><blockquote className="rounded-md bg-white p-7 text-ink"><p className="text-lg leading-8">{s.scenario}</p><footer className="mt-3 text-sm text-muted">An illustrative scenario</footer></blockquote></div></section>
        <section className="sec text-center"><div className="wrap"><h2 className="h3">Want to learn more?</h2><p>Related solutions</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">{related.map(([k, r]) => <Link key={k} href={`/solutions/${k}`} className="rounded-md bg-white p-6 text-left text-ink hover:-translate-y-1 transition"><h3 className="font-bold">{r.title}</h3><p className="mt-3 text-sm font-semibold text-brand">Learn more →</p></Link>)}</div>
        </div></section>
        <section className="sec bg-night"><div className="wrap"><div className="grid overflow-hidden rounded-md bg-[#f8f4ee] text-ink md:grid-cols-2"><div aria-hidden className="grid min-h-48 place-items-center bg-gradient-to-br from-brand to-accent text-8xl">🔔</div><div className="p-8"><h2 className="text-2xl font-bold">Give your next deadline a head start.</h2><p className="mt-3">Create a workspace and add your first contract.</p><Link href="/get-started" className="cta mt-5">Get started</Link></div></div></div></section>
      </div>
    );
  }
  const f = FEATURES[slug.join("/")];
  if (!f) notFound();
  return (
    <>
      <Hero eyebrow={f.eyebrow} title={f.title} intro={f.intro} art={<Art prompt={f.rows[0].title} chips={f.rows.map((r) => r.kicker.split(" ")[0])} lines={f.rows.flatMap((r) => r.points[0])} />} />
      <Strip />
      {f.rows.map((r, i) => (
        <section key={r.title} className="sec !py-14">
          <div className="wrap grid items-center gap-12 lg:grid-cols-2">
            <div className={i % 2 ? "lg:order-2" : ""}>
              <p className="text-sm font-bold">{r.kicker}</p><h2 className="h3 mt-2">{r.title}</h2><p className="mt-4 leading-8 text-white/85">{r.text}</p>
              <ul className="check mt-3 text-[15px]">{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <Link href="/get-started" className="cta-line mt-6">Get started</Link>
            </div>
            <Art prompt={r.kicker} chips={["Add", "Review", "Act"]} lines={r.points} />
          </div>
        </section>
      ))}
      <section className="sec grid-lines"><div className="wrap max-w-4xl"><h2 className="h3">Why teams choose RenewAlert for {f.eyebrow.toLowerCase()}</h2><ul className="check mt-4 leading-7">{f.why.map((w) => <li key={w}>{w}</li>)}</ul>
        <h2 className="h3 mt-12">Who it is for</h2><ul className="check mt-4 leading-7">{f.who.map((w) => <li key={w}>{w}</li>)}</ul></div></section>
      <Scenarios />
      <Faq items={f.faqs} />
      <Cta />
    </>
  );
}
