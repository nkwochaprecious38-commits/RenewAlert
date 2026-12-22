"use server";
import { redirect } from "next/navigation";
import { dateOrNull, done, editor, fail, numOrNull, str } from "@/lib/actions";
import { logActivity } from "@/lib/context";
import { ACCEPTED, fileText } from "@/lib/extract";
import { aiConfigured, extractContract } from "@/lib/gemini";

function fields(f: FormData) {
  const term = numOrNull(f, "renewal_term_months");
  const value = numOrNull(f, "value");
  return {
    title: str(f, "title"), counterparty: str(f, "counterparty"), contract_type: str(f, "contract_type") || "Other",
    status: str(f, "status") || "active", value: value === null ? null : Math.max(0, value),
    currency: (str(f, "currency", 3) || "USD").toUpperCase(),
    effective_date: dateOrNull(f, "effective_date"), end_date: dateOrNull(f, "end_date"),
    auto_renew: f.get("auto_renew") === "on",
    renewal_term_months: term === null ? null : Math.min(120, Math.max(1, Math.round(term))),
    notice_period_days: Math.min(730, Math.max(0, Math.round(numOrNull(f, "notice_period_days") ?? 30))),
    owner_id: str(f, "owner_id") || null,
    tags: str(f, "tags", 500).split(",").map((t) => t.trim()).filter(Boolean).slice(0, 12),
  };
}

export async function createContract(f: FormData) {
  const back = "/app/contracts/new";
  const { supabase, org, user } = await editor(back);
  const upload = f.get("file");
  const file = upload instanceof File && upload.size > 0 ? upload : null;
  let text = str(f, "text_content", 200_000);
  if (file) {
    if (file.size > 10 * 1024 * 1024) fail(back, "Files must be 10 MB or smaller.");
    if (!ACCEPTED.some((e) => file.name.toLowerCase().endsWith(e))) fail(back, "Upload a PDF, DOCX or TXT file.");
    try { text = (await fileText(file)).slice(0, 200_000); } catch { fail(back, "That file could not be read."); }
  }
  const row = { ...fields(f), org_id: org.id, owner_id: str(f, "owner_id") || user.id, text_content: text || null };
  if (!row.title) row.title = file?.name.replace(/\.\w+$/, "").slice(0, 200) || "Untitled contract";

  const created = await supabase.from("ra_contracts").insert(row).select("id").single();
  if (created.error) fail(back, created.error.message.includes("PLAN_LIMIT") ? "Your plan's contract limit is reached. Upgrade on the Billing page." : "The contract could not be saved.");
  const id = created.data!.id as string;

  if (file) {
    const path = `${org.id}/${id}/${file.name.replace(/[^\w.\-]+/g, "_").slice(-100)}`;
    const up = await supabase.storage.from("ra-contracts").upload(path, file, { contentType: file.type || "application/octet-stream" });
    if (up.error) fail(`/app/contracts/${id}`, "Contract saved, but the file upload failed.");
    await supabase.from("ra_contracts").update({ file_path: path, file_name: file.name }).eq("id", id);
  }
  await logActivity("contract.added", row.title);
  if (f.get("analyze") === "on" && text && aiConfigured()) {
    const message = await runAnalysis(id, f.get("title") === "");
    if (message) fail(`/app/contracts/${id}`, `Contract saved. ${message}`);
  }
  redirect(`/app/contracts/${id}?ok=${encodeURIComponent("Contract saved. Check the key dates below.")}`);
}

/** Returns an error message, or null on success. AI only fills fields the user left empty. */
async function runAnalysis(id: string, replaceTitle: boolean): Promise<string | null> {
  const { supabase, org } = await editor(`/app/contracts/${id}`);
  const { data: c } = await supabase.from("ra_contracts").select("*").eq("id", id).eq("org_id", org.id).single();
  if (!c?.text_content) return "There is no readable text to analyse (scanned images are not supported).";
  if (!aiConfigured()) return "AI is not configured on this server.";
  const allowed = await supabase.rpc("ra_consume_ai", { p_org: org.id });
  if (!allowed.data) return "Your monthly AI allowance is used up.";
  try {
    const x = await extractContract(c.text_content);
    const { error } = await supabase.from("ra_contracts").update({
      title: replaceTitle && x.title ? x.title.slice(0, 200) : c.title,
      counterparty: c.counterparty || x.counterparty,
      contract_type: c.contract_type === "Other" ? x.contract_type : c.contract_type,
      effective_date: c.effective_date ?? x.effective_date,
      end_date: c.end_date ?? x.end_date,
      auto_renew: c.auto_renew || x.auto_renew,
      renewal_term_months: c.renewal_term_months ?? x.renewal_term_months,
      notice_period_days: c.end_date ? c.notice_period_days : x.notice_period_days ?? c.notice_period_days,
      value: c.value ?? x.value, currency: c.value == null && x.value != null ? x.currency.toUpperCase() : c.currency,
      summary: x.summary, clauses: x.clauses, updated_at: new Date().toISOString(),
    }).eq("id", id);
    return error ? "The AI results could not be saved." : null;
  } catch (e) {
    return e instanceof Error ? e.message : "AI analysis failed.";
  }
}

export async function analyzeContract(f: FormData) {
  const id = str(f, "id");
  const message = await runAnalysis(id, false);
  if (message) fail(`/app/contracts/${id}`, message);
  done(`/app/contracts/${id}`, "Analysis complete. Verify the extracted terms against the document.");
}

export async function updateContract(f: FormData) {
  const id = str(f, "id");
  const back = `/app/contracts/${id}`;
  const { supabase, org } = await editor(back);
  const row = fields(f);
  if (!row.title) fail(back, "A title is required.");
  const { error } = await supabase.from("ra_contracts").update({ ...row, updated_at: new Date().toISOString() }).eq("id", id).eq("org_id", org.id);
  if (error) fail(back, "Changes could not be saved.");
  // Old reminders may refer to superseded dates.
  await supabase.from("ra_notifications").update({ read_at: new Date().toISOString() }).eq("contract_id", id).is("read_at", null);
  await logActivity("contract.updated", row.title);
  done(back, "Saved.");
}

export async function deleteContract(f: FormData) {
  const id = str(f, "id");
  const { supabase, org } = await editor(`/app/contracts/${id}`);
  const { data, error } = await supabase.from("ra_contracts").delete().eq("id", id).eq("org_id", org.id).select("title, file_path").single();
  if (error) fail(`/app/contracts/${id}`, "The contract could not be deleted.");
  if (data?.file_path) await supabase.storage.from("ra-contracts").remove([data.file_path]);
  await logActivity("contract.deleted", data!.title);
  done("/app/contracts", "Contract deleted.");
}
