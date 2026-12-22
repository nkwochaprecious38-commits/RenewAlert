import { redirect } from "next/navigation";
import { cache } from "react";
import { supabaseServer } from "./supabase/server";
import type { PlanId } from "./plans";

export type Role = "owner" | "admin" | "member" | "viewer";

export const getContext = cache(async () => {
  const supabase = await supabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");

  const membership = () => supabase.from("ra_members")
    .select("org_id, role, full_name, ra_organizations(id, name, plan, subscription_status)")
    .eq("user_id", user.id).order("created_at", { ascending: false }).limit(1);

  let { data, error } = await membership().maybeSingle();
  if (error) redirect("/setup-required");
  if (!data) {
    const meta = user.user_metadata ?? {};
    const created = await supabase.rpc("ra_create_organization", {
      p_name: String(meta.company || "My workspace").slice(0, 120),
      p_full_name: String(meta.full_name || ""),
    });
    if (created.error) redirect("/setup-required");
    // The extra filter changes the URL: Next.js would otherwise replay the earlier empty GET.
    ({ data } = await membership().eq("org_id", created.data as string).maybeSingle());
    if (!data) redirect("/setup-required");
  }
  const org = data!.ra_organizations as unknown as { id: string; name: string; plan: PlanId; subscription_status: string };
  return { supabase, user, org, role: data!.role as Role, fullName: data!.full_name as string };
});

export const canEdit = (role: Role) => role !== "viewer";
export const isAdmin = (role: Role) => role === "owner" || role === "admin";

export async function members() {
  const { supabase, org } = await getContext();
  const { data } = await supabase.from("ra_members").select("user_id, email, full_name, role").eq("org_id", org.id).order("created_at");
  return data ?? [];
}

export async function logActivity(action: string, detail: string) {
  const { supabase, org, user } = await getContext();
  await supabase.from("ra_activity").insert({ org_id: org.id, actor_id: user.id, action, detail });
}
