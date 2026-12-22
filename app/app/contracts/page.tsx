import Link from "next/link";
import { TYPES } from "@/components/contract-fields";
import { Badge, Empty, Flash, PageHeader } from "@/components/ui";
import { getContext } from "@/lib/context";
import { fmtDate, fmtMoney, renewalInfo } from "@/lib/dates";

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string; type?: string; status?: string; ok?: string; error?: string }> }) {
  const p = await searchParams;
  const { supabase, org } = await getContext();
  let query = supabase.from("ra_contracts").select("*").eq("org_id", org.id).order("created_at", { ascending: false }).limit(500);
  if (p.type) query = query.eq("contract_type", p.type);
  if (p.status) query = query.eq("status", p.status);
  // Strip characters that have meaning in PostgREST filter syntax.
  const term = (p.q ?? "").replace(/[,()*%\\"]/g, " ").trim();
  if (term) query = query.or(["title", "counterparty", "text_content"].map((c) => `${c}.ilike.*${term}*`).join(","));
  const { data } = await query;
  return (
    <>
      <PageHeader title="Repository" sub="Every agreement, searchable by name, counterparty or wording.">
        <a className="btn-2" href="/api/export">Export CSV</a><Link className="btn" href="/app/contracts/new">Add contract</Link>
      </PageHeader>
      <Flash params={p} />
      <form className="mb-4 flex flex-wrap gap-2">
        <input className="input max-w-xs" name="q" defaultValue={p.q} placeholder="Search contracts…" aria-label="Search" />
        <select className="input w-auto" name="type" defaultValue={p.type ?? ""} aria-label="Type"><option value="">All types</option>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
        <select className="input w-auto" name="status" defaultValue={p.status ?? ""} aria-label="Status"><option value="">All statuses</option>{["active", "draft", "expired", "terminated"].map((s) => <option key={s}>{s}</option>)}</select>
        <button className="btn-2">Filter</button>
      </form>
      {!data?.length ? <Empty title="No contracts match." href="/app/contracts/new" cta="Add contract" /> : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead><tr>{["Title", "Counterparty", "Type", "Status", "Value", "Ends"].map((h) => <th key={h} className="th">{h}</th>)}</tr></thead>
            <tbody>{data.map((c) => (
              <tr key={c.id} className="hover:bg-surface">
                <td className="td font-semibold"><Link className="hover:text-brand" href={`/app/contracts/${c.id}`}>{c.title}</Link></td>
                <td className="td">{c.counterparty || "—"}</td><td className="td">{c.contract_type}</td><td className="td"><Badge value={c.status} /></td>
                <td className="td">{fmtMoney(c.value, c.currency)}</td><td className="td">{fmtDate(renewalInfo(c)?.end ?? c.end_date)}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </>
  );
}
