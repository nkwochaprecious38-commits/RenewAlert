"use server";
import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";

export async function send(f: FormData) {
  if (f.get("website")) redirect("/contact?sent=1"); // honeypot
  const v = (k: string, n: number) => String(f.get(k) ?? "").trim().slice(0, n);
  const supabase = await supabaseServer();
  const { error } = await supabase.from("ra_leads").insert({ name: v("name", 120), email: v("email", 200), company: v("company", 120), message: v("message", 4000) });
  redirect(error ? "/contact?failed=1" : "/contact?sent=1");
}
