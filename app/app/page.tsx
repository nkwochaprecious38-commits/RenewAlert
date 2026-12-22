import Link from "next/link";
import { Badge, Empty, Flash, PageHeader } from "@/components/ui";
import { getContext } from "@/lib/context";
import { fmtDate, fmtMoney, renewalInfo } from "@/lib/dates";

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  const { supabase, org } = await getContext();
  const [contracts, requests, drafts, activity] = await Promise.all([
    supabase.from("ra_contracts").select("*").eq("org_id", org.id).limit(2000),
    supabase.from("ra_requests").select("id", { count: "exact", head: true }).eq("org_id", org.id).neq("status", "done"),
    supabase.from("ra_drafts").select("id", { count: "exact", head: true }).eq("org_id", org.id).in("status", ["in_review", "sent"]),
    supabase.from("ra_activity").select("*").eq("org_id", org.id).order("created_at", { ascending: false }).limit(8),
  ]);
  const all = contracts.data ?? [];
  const upcoming = all.flatMap((c) => { const i = renewalInfo(c); return i ? [{ c, i }] : []; }).sort((a, b) => a.i.noticeBy.localeCompare(b.i.noticeBy));
  const soon = upcoming.filter((u) => u.i.daysToNotice >= 0 && u.i.daysToNotice <= 90);
  const totals = new Map<string, number>();
  for (const c of all) if (c.status === "active" && c.value != null) totals.set(c.currency, (totals.get(c.currency) ?? 0) + Number(c.value));
  const stats: [string, string | number, string][] = [
    ["Active contracts", all.filter((c) => c.status === "active").length, "/app/contracts"],
    ["Decisions due in 90 days", soon.length, "/app/renewals"],
    ["Open requests", requests.count ?? 0, "/app/requests"],
    ["Awaiting review or signature", drafts.count ?? 0, "/app/drafts"],
  ];
  return (
    <>
      <PageHeader title="Dashboard" sub="Where your contract portfolio stands today."><Link className="btn" href="/app/contracts/new">Add contract</Link></PageHeader>
      <Flash params={await searchParams} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, href]) => (
          <Link key={label} href={href} className="card p-5 hover:border-brand"><p className="text-sm text-muted">{label}</p><p className="mt-2 text-3xl font-bold">{value}</p></Link>
        ))}
      </div>
      {totals.size > 0 && <p className="mt-4 text-sm text-muted">Active contract value: {[...totals].map(([cur, v]) => fmtMoney(v, cur)).join(" · ")}</p>}
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <section className="xl:col-span-2">
          <h2 className="mb-3 font-semibold">Next deadlines</h2>
          {upcoming.length === 0 ? <Empty title="No dated contracts yet. Add one to start tracking renewals." href="/app/contracts/new" cta="Add contract" /> : (
            <div className="card divide-y divide-line">
              {upcoming.slice(0, 8).map(({ c, i }) => (
                <Link key={c.id} href={`/app/contracts/${c.id}`} className="flex flex-wrap items-center justify-between gap-2 p-4 hover:bg-surface">
                  <span><span className="block text-sm font-semibold">{c.title}</span><span className="text-xs text-muted">{c.counterparty || "No counterparty"} · ends {fmtDate(i.end)}</span></span>
                  <span className="text-right text-sm">{i.daysToNotice < 0 ? <Badge value="expired" /> : null} <span className="block">{i.daysToNotice < 0 ? "Notice window passed" : `Notice by ${fmtDate(i.noticeBy)}`}</span><span className="text-xs text-muted">{i.daysToNotice >= 0 ? `${i.daysToNotice} days left` : `${i.daysToEnd} days to end`}</span></span>
                </Link>
              ))}
            </div>
          )}
        </section>
        <section>
          <h2 className="mb-3 font-semibold">Recent activity</h2>
          <div className="card divide-y divide-line">
            {(activity.data ?? []).map((a) => <div key={a.id} className="p-3 text-sm"><p className="font-medium">{a.action.replace(".", " ")}</p><p className="text-muted">{a.detail}</p><p className="text-xs text-muted">{fmtDate(a.created_at)}</p></div>)}
            {!activity.data?.length && <p className="p-4 text-sm text-muted">Activity will appear here.</p>}
          </div>
        </section>
      </div>
    </>
  );
}
