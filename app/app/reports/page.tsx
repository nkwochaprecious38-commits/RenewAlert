import { PageHeader, Empty } from "@/components/ui";
import { getContext } from "@/lib/context";
import { addMonths, renewalInfo, todayISO } from "@/lib/dates";

function Bars({ title, data }: { title: string; data: [string, number][] }) {
  const max = Math.max(1, ...data.map((d) => d[1]));
  return (
    <figure className="card p-5"><figcaption className="mb-4 font-semibold">{title}</figcaption>
      <ul className="space-y-2">{data.map(([label, n]) => (
        <li key={label} className="grid grid-cols-[9rem_1fr_2.5rem] items-center gap-2 text-sm">
          <span className="truncate capitalize text-muted">{label}</span>
          <span className="h-4"><span className="block h-4 rounded-r bg-brand" style={{ width: `${(n / max) * 100}%` }} /></span>
          <span className="text-right tabular-nums">{n}</span>
        </li>
      ))}</ul>
    </figure>
  );
}

export default async function Page() {
  const { supabase, org } = await getContext();
  const { data } = await supabase.from("ra_contracts").select("*").eq("org_id", org.id).limit(2000);
  const all = data ?? [];
  const count = (key: string) => [...all.reduce((m, c) => m.set(c[key] || "—", (m.get(c[key] || "—") ?? 0) + 1), new Map<string, number>())].sort((a, b) => b[1] - a[1]).slice(0, 10);
  const start = todayISO().slice(0, 7) + "-01";
  const months: [string, number][] = Array.from({ length: 12 }, (_, i) => {
    const m = addMonths(start, i).slice(0, 7);
    return [new Date(`${m}-01T00:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "2-digit", timeZone: "UTC" }), all.filter((c) => renewalInfo(c)?.end.startsWith(m)).length];
  });
  return (
    <>
      <PageHeader title="Reports" sub="A live view of your portfolio."><a className="btn-2" href="/api/export">Export CSV</a></PageHeader>
      {!all.length ? <Empty title="Reports appear once you add contracts." href="/app/contracts/new" cta="Add contract" /> : (
        <div className="grid gap-4 lg:grid-cols-2">
          <Bars title="Terms ending in the next 12 months" data={months} />
          <Bars title="Contracts by type" data={count("contract_type")} />
          <Bars title="Contracts by status" data={count("status")} />
          <Bars title="Top counterparties" data={count("counterparty")} />
        </div>
      )}
    </>
  );
}
