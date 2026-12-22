import Link from "next/link";
import { Empty, PageHeader } from "@/components/ui";
import { getContext } from "@/lib/context";
import { fmtDate, fmtMoney, renewalInfo } from "@/lib/dates";

export default async function Page() {
  const { supabase, org } = await getContext();
  const { data } = await supabase.from("ra_contracts").select("*").eq("org_id", org.id).eq("status", "active").not("end_date", "is", null).limit(2000);
  const rows = (data ?? []).map((c) => ({ c, i: renewalInfo(c)! })).sort((a, b) => a.i.noticeBy.localeCompare(b.i.noticeBy));
  const groups: [string, (d: number) => boolean][] = [
    ["Notice window passed", (d) => d < 0], ["Next 30 days", (d) => d >= 0 && d <= 30], ["31–90 days", (d) => d > 30 && d <= 90], ["Later", (d) => d > 90],
  ];
  return (
    <>
      <PageHeader title="Renewals" sub="Sorted by the last day you can still act.">{rows.length > 0 && <a className="btn-2" href="/api/calendar">Export all to calendar</a>}</PageHeader>
      {!rows.length && <Empty title="Add contracts with an end date to build your renewal timeline." href="/app/contracts/new" cta="Add contract" />}
      {groups.map(([label, test]) => {
        const list = rows.filter((r) => test(r.i.daysToNotice));
        return list.length > 0 && (
          <section key={label} className="mb-6">
            <h2 className="mb-2 font-semibold">{label} <span className="text-muted">({list.length})</span></h2>
            <div className="card divide-y divide-line">{list.map(({ c, i }) => (
              <Link key={c.id} href={`/app/contracts/${c.id}`} className="grid gap-1 p-4 text-sm hover:bg-surface md:grid-cols-4">
                <span className="font-semibold">{c.title}</span><span className="text-muted">Notice by {fmtDate(i.noticeBy)}</span>
                <span className="text-muted">{c.auto_renew ? "Auto-renews" : "Expires"} {fmtDate(i.end)}</span><span className="md:text-right">{fmtMoney(c.value, c.currency)}</span>
              </Link>
            ))}</div>
          </section>
        );
      })}
    </>
  );
}
