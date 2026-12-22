"use server";
import { done, editor, fail, str } from "@/lib/actions";

export async function voidSignature(f: FormData) {
  const { supabase, org } = await editor("/app/signatures");
  const { data, error } = await supabase.from("ra_signatures").update({ status: "void" }).eq("id", str(f, "id")).eq("org_id", org.id).eq("status", "pending").select("draft_id");
  if (error || !data?.length) fail("/app/signatures", "That request could not be voided.");
  const draft = data![0].draft_id;
  const { count } = await supabase.from("ra_signatures").select("id", { count: "exact", head: true }).eq("draft_id", draft).eq("status", "pending");
  if (!count) await supabase.from("ra_drafts").update({ status: "draft" }).eq("id", draft).eq("status", "sent");
  done("/app/signatures", "Signing link voided.");
}
