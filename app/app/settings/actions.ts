"use server";
import { admin, done, fail, str } from "@/lib/actions";
import { getContext } from "@/lib/context";

export async function saveProfile(f: FormData) {
  const { supabase, user } = await getContext();
  const full_name = str(f, "full_name", 120);
  const { error } = await supabase.from("ra_members").update({ full_name }).eq("user_id", user.id);
  if (error) fail("/app/settings", "Your profile could not be saved.");
  await supabase.auth.updateUser({ data: { full_name } });
  done("/app/settings", "Profile saved.");
}

export async function saveWorkspace(f: FormData) {
  const { supabase, org } = await admin("/app/settings");
  const { error } = await supabase.from("ra_organizations").update({ name: str(f, "name", 120) }).eq("id", org.id);
  if (error) fail("/app/settings", "The workspace name could not be saved.");
  done("/app/settings", "Workspace saved.");
}

export async function changePassword(f: FormData) {
  const { supabase, user } = await getContext();
  const next = String(f.get("password"));
  if (next.length < 8) fail("/app/settings", "Use at least 8 characters.");
  const check = await supabase.auth.signInWithPassword({ email: user.email!, password: String(f.get("current")) });
  if (check.error) fail("/app/settings", "Your current password is incorrect.");
  const { error } = await supabase.auth.updateUser({ password: next });
  if (error) fail("/app/settings", error.message);
  done("/app/settings", "Password changed.");
}
