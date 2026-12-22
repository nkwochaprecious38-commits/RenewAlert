import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
import { safePath } from "@/lib/safe";
import { SITE_URL } from "@/lib/env";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  if (code) {
    const supabase = await supabaseServer();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(safePath(url.searchParams.get("next")), SITE_URL));
  }
  return NextResponse.redirect(new URL("/sign-in?error=" + encodeURIComponent("That link is invalid or has expired."), SITE_URL));
}
