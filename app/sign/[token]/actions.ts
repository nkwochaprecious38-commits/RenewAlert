"use server";
import { revalidatePath } from "next/cache";
import { supabaseServer } from "@/lib/supabase/server";

export async function sign(f: FormData) {
  const token = String(f.get("token"));
  const decline = f.get("intent") === "decline";
  if (!decline && f.get("consent") !== "on") return;
  const supabase = await supabaseServer();
  await supabase.rpc("ra_sign", { p_token: token, p_name: String(f.get("name") ?? "").slice(0, 120), p_decline: decline });
  revalidatePath(`/sign/${token}`);
}
