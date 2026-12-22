"use server";
import { dateOrNull, done, editor, fail, str } from "@/lib/actions";
import { logActivity } from "@/lib/context";

export async function createRequest(f: FormData) {
  const { supabase, org, user } = await editor("/app/requests");
  const title = str(f, "title");
  const { error } = await supabase.from("ra_requests").insert({
    org_id: org.id, requester_id: user.id, title, description: str(f, "description", 4000), contract_type: str(f, "contract_type"),
    priority: str(f, "priority"), assignee_id: str(f, "assignee_id") || null, due_date: dateOrNull(f, "due_date"),
  });
  if (!title || error) fail("/app/requests", "The request could not be created.");
  await logActivity("request.created", title);
  done("/app/requests", "Request created.");
}

export async function updateRequest(f: FormData) {
  const id = str(f, "id");
  const { supabase, org } = await editor(`/app/requests/${id}`);
  const { error } = await supabase.from("ra_requests").update({
    status: str(f, "status"), priority: str(f, "priority"), assignee_id: str(f, "assignee_id") || null, due_date: dateOrNull(f, "due_date"),
  }).eq("id", id).eq("org_id", org.id);
  if (error) fail(`/app/requests/${id}`, "Changes could not be saved.");
  done(`/app/requests/${id}`, "Saved.");
}

export async function addComment(f: FormData) {
  const id = str(f, "id");
  const { supabase, org, user } = await editor(`/app/requests/${id}`);
  const body = str(f, "body", 4000);
  const { error } = await supabase.from("ra_request_comments").insert({ org_id: org.id, request_id: id, author_id: user.id, body });
  if (!body || error) fail(`/app/requests/${id}`, "The comment could not be added.");
  done(`/app/requests/${id}`, "Comment added.");
}
