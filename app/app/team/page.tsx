import { Submit } from "@/components/submit";
import { Flash, PageHeader } from "@/components/ui";
import { getContext, isAdmin, members } from "@/lib/context";
import { SITE_URL } from "@/lib/env";
import { LIMITS } from "@/lib/plans";
import { changeRole, invite, removeMember, revoke } from "./actions";

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string; ok?: string }> }) {
  const { supabase, org, role, user } = await getContext();
  const [people, { data: invites }] = await Promise.all([members(), supabase.from("ra_invitations").select("*").eq("org_id", org.id).is("accepted_at", null)]);
  return (
    <>
      <PageHeader title="Team" sub={`${people.length} of ${LIMITS[org.plan].seats} seats used.`} />
      <Flash params={await searchParams} />
      <div className="card divide-y divide-line">{people.map((p) => (
        <div key={p.user_id} className="flex flex-wrap items-center justify-between gap-2 p-4 text-sm">
          <span><span className="block font-semibold">{p.full_name || p.email}</span><span className="text-muted">{p.email}</span></span>
          {role === "owner" && p.user_id !== user.id ? (
            <span className="flex gap-2">
              <form action={changeRole} className="flex gap-2"><input type="hidden" name="user_id" value={p.user_id} /><select className="input w-auto" name="role" defaultValue={p.role} aria-label="Role">{["admin", "member", "viewer"].map((r) => <option key={r}>{r}</option>)}</select><button className="btn-2">Save</button></form>
              <form action={removeMember}><input type="hidden" name="user_id" value={p.user_id} /><button className="btn-2">Remove</button></form>
            </span>
          ) : <span className="capitalize text-muted">{p.role}</span>}
        </div>
      ))}</div>
      {isAdmin(role) && (
        <section className="mt-6">
          <h2 className="mb-2 font-semibold">Invite a colleague</h2>
          <form action={invite} className="flex flex-wrap gap-2"><input className="input max-w-xs" type="email" name="email" placeholder="name@company.com" aria-label="Email" required /><select className="input w-auto" name="role" defaultValue="member" aria-label="Role"><option>admin</option><option>member</option><option>viewer</option></select><Submit>Create invitation</Submit></form>
          <div className="mt-3 space-y-2">{(invites ?? []).map((i) => (
            <div key={i.id} className="card flex flex-wrap items-center gap-2 p-3 text-sm"><span>{i.email} · {i.role}</span><input className="input min-w-60 flex-1" readOnly value={`${SITE_URL}/invite/${i.token}`} aria-label="Invitation link" /><form action={revoke}><input type="hidden" name="id" value={i.id} /><button className="btn-2">Revoke</button></form></div>
          ))}</div>
        </section>
      )}
    </>
  );
}
