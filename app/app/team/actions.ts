"use server";
import { admin, done, fail, str } from "@/lib/actions";
import { LIMITS } from "@/lib/plans";

export async function invite(f: FormData) {
  const { supabase, org } = await admin("/app/team");
  const email = str(f, "email").toLowerCase();
  if (!email.includes("@")) fail("/app/team", "Enter a valid email.");
  const [m, i] = await Promise.all([
    supabase.from("ra_members").select("user_id", { count: "exact", head: true }).eq("org_id", org.id),
    supabase.from("ra_invitations").select("id", { count: "exact", head: true }).eq("org_id", org.id).is("accepted_at", null),
  ]);
  if ((m.count ?? 0) + (i.count ?? 0) >= LIMITS[org.plan].seats) fail("/app/team", "No free seats on your plan.");
  const role = ["admin", "member", "viewer"].includes(str(f, "role")) ? str(f, "role") : "member";
  const { error } = await supabase.from("ra_invitations").insert({ org_id: org.id, email, role });
  if (error) fail("/app/team", "The invitation could not be created.");
  done("/app/team", "Invitation created. Copy the link and send it to your colleague.");
}

export async function revoke(f: FormData) {
  const { supabase, org } = await admin("/app/team");
  await supabase.from("ra_invitations").delete().eq("id", str(f, "id")).eq("org_id", org.id);
  done("/app/team", "Invitation revoked.");
}

export async function changeRole(f: FormData) {
  const { supabase, org } = await admin("/app/team");
  const { data, error } = await supabase.from("ra_members").update({ role: str(f, "role") }).eq("org_id", org.id).eq("user_id", str(f, "user_id")).select("user_id");
  if (error || !data?.length) fail("/app/team", "Only the owner can change roles.");
  done("/app/team", "Role updated.");
}

export async function removeMember(f: FormData) {
  const { supabase, org } = await admin("/app/team");
  const { data, error } = await supabase.from("ra_members").delete().eq("org_id", org.id).eq("user_id", str(f, "user_id")).select("user_id");
  if (error || !data?.length) fail("/app/team", "That member could not be removed.");
  done("/app/team", "Member removed.");
}
