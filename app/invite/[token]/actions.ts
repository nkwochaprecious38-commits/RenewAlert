"use server";
import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";

export async function accept(f: FormData) {
  const token = String(f.get("token"));
  const supabase = await supabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");
  const { error } = await supabase.rpc("ra_accept_invitation", { p_token: token, p_full_name: String(user.user_metadata?.full_name ?? "") });
  if (error) redirect(`/invite/${encodeURIComponent(token)}?error=${encodeURIComponent(error.message)}`);
  redirect("/app");
}
