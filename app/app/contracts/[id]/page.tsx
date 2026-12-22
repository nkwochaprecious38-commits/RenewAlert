import { notFound } from "next/navigation";
import { ContractFields } from "@/components/contract-fields";
import { Submit } from "@/components/submit";
import { Badge, Flash, PageHeader } from "@/components/ui";
import { canEdit, getContext, members } from "@/lib/context";
import { fmtDate, renewalInfo } from "@/lib/dates";
import { analyzeContract, deleteContract, updateContract } from "../actions";

export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string; ok?: string }> }) {
  const { id } = await params;
  const { supabase, org, role } = await getContext();
  const { data: c } = await supabase.from("ra_contracts").select("*").eq("id", id).eq("org_id", org.id).maybeSingle();
  if (!c) notFound();
  const info = renewalInfo(c);
  const url = c.file_path ? (await supabase.storage.from("ra-contracts").createSignedUrl(c.file_path, 600, { download: c.file_name })).data?.signedUrl : null;
  return (
    <>
      <PageHeader title={c.title} sub={c.counterparty}>
        {url && <a className="btn-2" href={url}>Download file</a>}
        {info && <a className="btn-2" href={`/api/calendar?contract=${c.id}`}>Add to calendar</a>}
        {canEdit(role) && <form action={analyzeContract}><input type="hidden" name="id" value={c.id} /><Submit>Analyse with AI</Submit></form>}
      </PageHeader>
      <Flash params={await searchParams} />
      {info && (
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="card p-4"><p className="text-sm text-muted">Current term ends</p><p className="text-xl font-bold">{fmtDate(info.end)}</p><p className="text-xs text-muted">{info.daysToEnd} days</p></div>
          <div className="card p-4"><p className="text-sm text-muted">Give notice by</p><p className="text-xl font-bold">{fmtDate(info.noticeBy)}</p><p className={`text-xs ${info.daysToNotice < 30 ? "font-semibold text-red-700" : "text-muted"}`}>{info.daysToNotice < 0 ? "Deadline has passed" : `${info.daysToNotice} days left`}</p></div>
          <div className="card p-4"><p className="text-sm text-muted">If nothing happens</p><p className="text-xl font-bold">{c.auto_renew ? "Auto-renews" : "Expires"}</p></div>
        </div>
      )}
      <div className="grid gap-6 xl:grid-cols-2">
        <form action={updateContract} className="card space-y-4 p-6">
          <h2 className="font-semibold">Details</h2>
          <input type="hidden" name="id" value={c.id} />
          <fieldset disabled={!canEdit(role)}><ContractFields c={c} people={await members()} /></fieldset>
          {canEdit(role) && <Submit>Save changes</Submit>}
        </form>
        <div className="space-y-6">
          <section className="card p-6"><h2 className="mb-2 font-semibold">Summary</h2><p className="text-sm text-muted">{c.summary || "Run AI analysis to summarise this contract."}</p></section>
          {c.clauses?.length > 0 && (
            <section className="card p-6"><h2 className="mb-3 font-semibold">Key clauses</h2>
              <ul className="space-y-3">{c.clauses.map((k: { name: string; excerpt: string; risk: string }, i: number) => (
                <li key={i} className="border-l-4 border-brand/40 pl-3"><p className="flex items-center gap-2 text-sm font-semibold">{k.name} <Badge value={k.risk} /></p><p className="text-sm text-muted">{k.excerpt}</p></li>
              ))}</ul>
            </section>
          )}
          {c.text_content && <section className="card p-6"><h2 className="mb-2 font-semibold">Document text</h2><pre className="max-h-96 overflow-auto whitespace-pre-wrap font-sans text-sm text-muted">{c.text_content}</pre></section>}
          {canEdit(role) && (
            <details className="card p-4 text-sm"><summary className="cursor-pointer text-red-700">Delete contract</summary>
              <form action={deleteContract} className="mt-3"><input type="hidden" name="id" value={c.id} /><p className="mb-2 text-muted">This permanently removes the record and its file.</p><Submit className="btn-2">Delete permanently</Submit></form>
            </details>
          )}
        </div>
      </div>
    </>
  );
}
