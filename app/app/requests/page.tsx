import Link from "next/link";
import { TYPES } from "@/components/contract-fields";
import { Submit } from "@/components/submit";
import { Badge, Flash, PageHeader } from "@/components/ui";
import { canEdit, getContext, members } from "@/lib/context";
import { fmtDate } from "@/lib/dates";
import { createRequest } from "./actions";

const COLUMNS = [["new", "New"], ["in_progress", "In progress"], ["waiting", "Waiting"], ["done", "Done"]];

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string; ok?: string }> }) {
  const { supabase, org, role } = await getContext();
  const [{ data }, people] = await Promise.all([
    supabase.from("ra_requests").select("*").eq("org_id", org.id).order("created_at", { ascending: false }).limit(500), members(),
  ]);
  const name = (id: string) => { const p = people.find((m) => m.user_id === id); return p ? p.full_name || p.email : "Unassigned"; };
  return (
    <>
      <PageHeader title="Requests" sub="Intake and track contract work from across your company." />
      <Flash params={await searchParams} />
      {canEdit(role) && (
        <details className="card mb-6 p-4"><summary className="cursor-pointer font-semibold text-brand">New request</summary>
          <form action={createRequest} className="mt-4 grid gap-3 md:grid-cols-2">
            <input className="input" name="title" placeholder="What do you need?" aria-label="Title" required />
            <select className="input" name="contract_type" aria-label="Contract type">{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
            <select className="input" name="priority" defaultValue="medium" aria-label="Priority">{["low", "medium", "high", "urgent"].map((t) => <option key={t}>{t}</option>)}</select>
            <select className="input" name="assignee_id" aria-label="Assignee"><option value="">Unassigned</option>{people.map((p) => <option key={p.user_id} value={p.user_id}>{p.full_name || p.email}</option>)}</select>
            <label className="block"><span className="label">Due date</span><input className="input" type="date" name="due_date" /></label>
            <textarea className="input md:col-span-2" name="description" rows={3} placeholder="Background, parties, deadlines…" aria-label="Description" />
            <div><Submit>Create request</Submit></div>
          </form>
        </details>
      )}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {COLUMNS.map(([status, label]) => {
          const list = (data ?? []).filter((r) => r.status === status);
          return (
            <section key={status}>
              <h2 className="mb-2 text-sm font-semibold">{label} <span className="text-muted">({list.length})</span></h2>
              <div className="space-y-2">{list.map((r) => (
                <Link key={r.id} href={`/app/requests/${r.id}`} className="card block p-4 text-sm hover:border-brand">
                  <p className="font-semibold">{r.title}</p><p className="mt-1 text-xs text-muted">{name(r.assignee_id)}{r.due_date && ` · due ${fmtDate(r.due_date)}`}</p><div className="mt-2"><Badge value={r.priority} /></div>
                </Link>
              ))}{!list.length && <p className="rounded-xl border border-dashed border-line p-4 text-center text-xs text-muted">Nothing here</p>}</div>
            </section>
          );
        })}
      </div>
    </>
  );
}
