"use server";
import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import { SITE_URL } from "@/lib/env";
import { safePath } from "@/lib/safe";

const q = encodeURIComponent;

export async function signIn(form: FormData) {
  const supabase = await supabaseServer();
  const next = safePath(form.get("next"));
  const { error } = await supabase.auth.signInWithPassword({
    email: String(form.get("email")), password: String(form.get("password")),
  });
  if (error) redirect(`/sign-in?error=${q(error.message)}&next=${q(next)}`);
  redirect(next);
}

export async function signUp(form: FormData) {
  const supabase = await supabaseServer();
  const next = safePath(form.get("next"));
  const password = String(form.get("password"));
  if (password.length < 8) redirect(`/get-started?error=${q("Use at least 8 characters for your password.")}&next=${q(next)}`);
  const { data, error } = await supabase.auth.signUp({
    email: String(form.get("email")), password,
    options: {
      data: { full_name: String(form.get("full_name")), company: String(form.get("company")) },
      emailRedirectTo: `${SITE_URL}/auth/callback?next=${q(next)}`,
    },
  });
  if (error) redirect(`/get-started?error=${q(error.message)}&next=${q(next)}`);
  if (!data.session) redirect(`/sign-in?ok=${q("Check your email to confirm your account, then sign in.")}`);
  redirect(next);
}

export async function signOut() {
  const supabase = await supabaseServer();
  await supabase.auth.signOut({ scope: "local" });
  redirect("/sign-in?ok=" + q("You have signed out."));
}

export async function requestReset(form: FormData) {
  const supabase = await supabaseServer();
  await supabase.auth.resetPasswordForEmail(String(form.get("email")), { redirectTo: `${SITE_URL}/auth/callback?next=/reset-password` });
  // Same answer whether or not the account exists.
  redirect(`/forgot-password?ok=${q("If an account exists for that email, a reset link is on its way.")}`);
}

export async function updatePassword(form: FormData) {
  const supabase = await supabaseServer();
  const password = String(form.get("password"));
  if (password.length < 8) redirect(`/reset-password?error=${q("Use at least 8 characters.")}`);
  const { error } = await supabase.auth.updateUser({ password });
  if (error) redirect(`/reset-password?error=${q(error.message)}`);
  redirect("/app?ok=" + q("Password updated."));
}
