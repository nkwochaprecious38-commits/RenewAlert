import { notFound } from "next/navigation";
import { Submit } from "@/components/submit";
import { Flash, PageHeader } from "@/components/ui";
import { canEdit, getContext, members } from "@/lib/context";
import { fmtDate } from "@/lib/dates";
import { addComment, updateRequest } from "../actions";

export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string; ok?: string }> }) {
  const { id } = await params;
  const { supabase, org, role } = await getContext();
  const { data: r } = await supabase.from("ra_requests").select("*").eq("id", id).eq("org_id", org.id).maybeSingle();
  if (!r) notFound();
  const [{ data: comments }, people] = await Promise.all([supabase.from("ra_request_comments").select("*").eq("request_id", id).order("created_at"), members()]);
  const name = (uid: string) => { const p = people.find((m) => m.user_id === uid); return p ? p.full_name || p.email : "Former member"; };
  return (
    <>
      <PageHeader title={r.title} sub={`${r.contract_type} · requested by ${name(r.requester_id)} on ${fmtDate(r.created_at)}`} />
      <Flash params={await searchParams} />
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="space-y-4 lg:col-span-2">
          <div className="card p-6"><p className="whitespace-pre-wrap text-sm">{r.description || "No description."}</p></div>
          {(comments ?? []).map((c) => <div key={c.id} className="card p-4 text-sm"><p className="font-semibold">{name(c.author_id)} <span className="font-normal text-muted">· {fmtDate(c.created_at)}</span></p><p className="mt-1 whitespace-pre-wrap">{c.body}</p></div>)}
          {canEdit(role) && <form action={addComment} className="card space-y-3 p-4"><input type="hidden" name="id" value={id} /><textarea className="input" name="body" rows={3} required placeholder="Add a comment" aria-label="Comment" /><Submit>Comment</Submit></form>}
        </section>
        <form action={updateRequest} className="card h-fit space-y-3 p-5">
          <input type="hidden" name="id" value={id} />
          <label className="block"><span className="label">Status</span><select className="input" name="status" defaultValue={r.status}><option value="new">New</option><option value="in_progress">In progress</option><option value="waiting">Waiting</option><option value="done">Done</option></select></label>
          <label className="block"><span className="label">Priority</span><select className="input" name="priority" defaultValue={r.priority}>{["low", "medium", "high", "urgent"].map((t) => <option key={t}>{t}</option>)}</select></label>
          <label className="block"><span className="label">Assignee</span><select className="input" name="assignee_id" defaultValue={r.assignee_id ?? ""}><option value="">Unassigned</option>{people.map((p) => <option key={p.user_id} value={p.user_id}>{p.full_name || p.email}</option>)}</select></label>
          <label className="block"><span className="label">Due date</span><input className="input" type="date" name="due_date" defaultValue={r.due_date ?? ""} /></label>
          {canEdit(role) && <Submit>Save</Submit>}
        </form>
      </div>
    </>
  );
}
