export function Doc({ title, updated, sections }: { title: string; updated?: string; sections: [string, string][] }) {
  return (
    <article className="sec"><div className="wrap max-w-3xl">
      <h1 className="h1">{title}</h1>{updated && <p className="mt-2 text-sm text-white/60">{updated}</p>}
      {sections.map(([h, p]) => <section key={h} className="mt-10"><h2 className="text-2xl font-semibold">{h}</h2><p className="mt-3 leading-8 text-white/85">{p}</p></section>)}
    </div></article>
  );
}
