import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Submit } from "@/components/submit";
import { Badge, Flash, PageHeader } from "@/components/ui";
import { canEdit, getContext, members } from "@/lib/context";
import { fmtDate } from "@/lib/dates";
import { aiConfigured } from "@/lib/gemini";
import { assistDraft, decide, fileDraft, requestApproval, saveDraft, sendForSignature } from "../actions";

export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string; ok?: string }> }) {
  const { id } = await params;
  const { supabase, org, role, user } = await getContext();
  const { data: d } = await supabase.from("ra_drafts").select("*").eq("id", id).eq("org_id", org.id).maybeSingle();
  if (!d) notFound();
  const [{ data: approvals }, { data: versions }, people] = await Promise.all([
    supabase.from("ra_approvals").select("*").eq("draft_id", id).order("created_at", { ascending: false }),
    supabase.from("ra_draft_versions").select("*").eq("draft_id", id).order("created_at", { ascending: false }).limit(10),
    members(),
  ]);
  const name = (uid: string) => { const p = people.find((m) => m.user_id === uid); return p ? p.full_name || p.email : "Former member"; };
  const locked = d.status === "sent" || d.status === "signed" || !canEdit(role);
  const suggestion = (await cookies()).get(`ra_ai_${id}`)?.value;
  const hidden = <input type="hidden" name="id" value={id} />;
  return (
    <>
      <PageHeader title={d.title} sub={d.counterparty}><Badge value={d.status} />
        {canEdit(role) && (d.status === "signed" || d.status === "approved") && <form action={fileDraft}>{hidden}<Submit className="btn-2">Add to repository</Submit></form>}
      </PageHeader>
      <Flash params={await searchParams} />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <form action={saveDraft} className="card space-y-3 p-5">
            {hidden}
            <div className="grid gap-3 md:grid-cols-2"><input className="input" name="title" defaultValue={d.title} aria-label="Title" readOnly={locked} /><input className="input" name="counterparty" defaultValue={d.counterparty} aria-label="Counterparty" placeholder="Counterparty" readOnly={locked} /></div>
            <textarea className="input font-serif leading-7" name="body" rows={22} defaultValue={d.body} aria-label="Document text" readOnly={locked} key={d.updated_at} />
            {!locked && <Submit>Save draft</Submit>}
          </form>
          {suggestion && <section className="card p-5"><h2 className="mb-2 font-semibold">AI suggestion</h2><pre className="whitespace-pre-wrap font-sans text-sm">{suggestion}</pre></section>}
        </div>
        <aside className="space-y-4">
          {canEdit(role) && (
            <form action={assistDraft} className="card space-y-2 p-4">{hidden}<h2 className="font-semibold">AI assistant</h2>
              <textarea className="input" name="instruction" rows={3} placeholder="e.g. Draft a mutual limitation of liability clause" aria-label="Instruction" required />
              <Submit disabled={!aiConfigured()}>Suggest</Submit>{!aiConfigured() && <p className="text-xs text-muted">Unavailable until an AI key is configured.</p>}
            </form>
          )}
          <section className="card space-y-3 p-4"><h2 className="font-semibold">Approvals</h2>
            {(approvals ?? []).map((a) => (
              <div key={a.id} className="border-t border-line pt-2 text-sm">
                <p className="flex justify-between gap-2"><span>{name(a.approver_id)}</span><Badge value={a.status} /></p>
                {a.note && <p className="text-muted">{a.note}</p>}
                {a.status === "pending" && a.approver_id === user.id && (
                  <form action={decide} className="mt-2 space-y-2">{hidden}<input type="hidden" name="approval_id" value={a.id} />
                    <input className="input" name="note" placeholder="Note (optional)" aria-label="Note" />
                    <div className="flex gap-2"><button className="btn" name="decision" value="approved">Approve</button><button className="btn-2" name="decision" value="rejected">Reject</button></div>
                  </form>
                )}
              </div>
            ))}
            {!locked && <form action={requestApproval} className="space-y-2">{hidden}<select className="input" name="approver_id" aria-label="Approver">{people.filter((p) => p.role !== "viewer").map((p) => <option key={p.user_id} value={p.user_id}>{p.full_name || p.email}</option>)}</select><Submit className="btn-2">Request approval</Submit></form>}
          </section>
          {canEdit(role) && d.status !== "signed" && (
            <form action={sendForSignature} className="card space-y-2 p-4">{hidden}<h2 className="font-semibold">Send for signature</h2>
              <input className="input" name="signer_name" placeholder="Signer name" aria-label="Signer name" required />
              <input className="input" type="email" name="signer_email" placeholder="Signer email" aria-label="Signer email" required />
              <Submit>Create signing link</Submit>
            </form>
          )}
          {!!versions?.length && <section className="card p-4"><h2 className="mb-2 font-semibold">Earlier versions</h2>{versions.map((v) => <details key={v.id} className="border-t border-line py-2 text-sm"><summary className="cursor-pointer">{fmtDate(v.created_at)} · {name(v.created_by)}</summary><pre className="mt-2 max-h-60 overflow-auto whitespace-pre-wrap font-sans text-muted">{v.body}</pre></details>)}</section>}
        </aside>
      </div>
    </>
  );
}
