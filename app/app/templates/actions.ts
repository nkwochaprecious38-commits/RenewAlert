"use server";
import { redirect } from "next/navigation";
import { done, editor, fail, str } from "@/lib/actions";
import { logActivity } from "@/lib/context";
import { merge, mergeFields } from "@/lib/merge";

export async function saveTemplate(f: FormData) {
  const { supabase, org } = await editor("/app/templates");
  const id = str(f, "id");
  const row = { name: str(f, "name"), category: str(f, "category") || "Other", body: str(f, "body", 100_000) };
  if (!row.name || !row.body) fail("/app/templates", "A name and body are required.");
  const { error } = id
    ? await supabase.from("ra_templates").update(row).eq("id", id).eq("org_id", org.id)
    : await supabase.from("ra_templates").insert({ ...row, org_id: org.id });
  if (error) fail("/app/templates", "The template could not be saved.");
  done("/app/templates", "Template saved.");
}

export async function deleteTemplate(f: FormData) {
  const { supabase, org } = await editor("/app/templates");
  await supabase.from("ra_templates").delete().eq("id", str(f, "id")).eq("org_id", org.id);
  done("/app/templates", "Template deleted.");
}

export async function draftFromTemplate(f: FormData) {
  const { supabase, org, user } = await editor("/app/templates");
  const { data: t } = await supabase.from("ra_templates").select("*").eq("id", str(f, "id")).eq("org_id", org.id).single();
  if (!t) fail("/app/templates", "Template not found.");
  const values = Object.fromEntries(mergeFields(t!.body).map((k) => [k, str(f, `field_${k}`, 2000)]));
  const title = str(f, "title") || t!.name;
  const { data, error } = await supabase.from("ra_drafts").insert({
    org_id: org.id, created_by: user.id, title, counterparty: values.counterparty_name ?? "", body: merge(t!.body, values),
  }).select("id").single();
  if (error) fail("/app/templates", "The draft could not be created.");
  await logActivity("draft.created", title);
  redirect(`/app/drafts/${data!.id}`);
}
