import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { canEdit, getContext, isAdmin } from "./context";

/** Redirects back with a message. Never returns. */
export const fail = (path: string, message: string): never => redirect(`${path}?error=${encodeURIComponent(message)}`);
export const done = (path: string, message: string): never => {
  revalidatePath("/app", "layout"); // the header and sidebar show workspace data too
  redirect(`${path}?ok=${encodeURIComponent(message)}`);
};

export async function editor(path: string) {
  const ctx = await getContext();
  if (!canEdit(ctx.role)) fail(path, "Your role is view-only.");
  return ctx;
}
export async function admin(path: string) {
  const ctx = await getContext();
  if (!isAdmin(ctx.role)) fail(path, "Only workspace admins can do that.");
  return ctx;
}
export const str = (f: FormData, k: string, max = 200) => String(f.get(k) ?? "").trim().slice(0, max);
export const dateOrNull = (f: FormData, k: string) => (/^\d{4}-\d{2}-\d{2}$/.test(str(f, k)) ? str(f, k) : null);
export function numOrNull(f: FormData, k: string) {
  const v = str(f, k);
  return v === "" || !Number.isFinite(Number(v)) ? null : Number(v);
}
