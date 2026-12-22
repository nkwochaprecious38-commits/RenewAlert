import Link from "next/link";
import { Submit } from "@/components/submit";
import { Badge, Empty, Flash, PageHeader } from "@/components/ui";
import { canEdit, getContext } from "@/lib/context";
import { fmtDate } from "@/lib/dates";
import { newDraft } from "./actions";

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string; ok?: string }> }) {
  const { supabase, org, role } = await getContext();
  const { data } = await supabase.from("ra_drafts").select("id, title, counterparty, status, updated_at").eq("org_id", org.id).order("updated_at", { ascending: false }).limit(300);
  return (
    <>
      <PageHeader title="Drafts" sub="Write, review, approve and send agreements."><Link className="btn-2" href="/app/templates">Start from a template</Link></PageHeader>
      <Flash params={await searchParams} />
      {canEdit(role) && <form action={newDraft} className="mb-4 flex flex-wrap gap-2"><input className="input max-w-xs" name="title" placeholder="New draft title" aria-label="Title" required /><input className="input max-w-xs" name="counterparty" placeholder="Counterparty" aria-label="Counterparty" /><Submit>New draft</Submit></form>}
      {!data?.length ? <Empty title="No drafts yet." /> : (
        <div className="card divide-y divide-line">{data.map((d) => (
          <Link key={d.id} href={`/app/drafts/${d.id}`} className="flex items-center justify-between gap-3 p-4 text-sm hover:bg-surface">
            <span><span className="block font-semibold">{d.title}</span><span className="text-muted">{d.counterparty || "No counterparty"} · updated {fmtDate(d.updated_at)}</span></span><Badge value={d.status} />
          </Link>
        ))}</div>
      )}
    </>
  );
}
