import Link from "next/link";
import { notFound } from "next/navigation";
import { AuthCard } from "@/components/auth-card";
import { Submit } from "@/components/submit";
import { supabaseServer } from "@/lib/supabase/server";
import { accept } from "./actions";

export const metadata = { title: "Join workspace", robots: { index: false } };

export default async function Page({ params, searchParams }: { params: Promise<{ token: string }>; searchParams: Promise<{ error?: string }> }) {
  const { token } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(token)) notFound();
  const supabase = await supabaseServer();
  const [{ data }, { data: { user } }] = await Promise.all([supabase.rpc("ra_invite_preview", { p_token: token }), supabase.auth.getUser()]);
  const i = data?.[0];
  if (!i) notFound();
  const next = encodeURIComponent(`/invite/${token}`);
  return (
    <AuthCard title={`Join ${i.org_name}`} sub={`Invitation for ${i.email} as ${i.role}.`} params={await searchParams}>
      {user ? (
        <form action={accept}><input type="hidden" name="token" value={token} /><Submit className="btn w-full">Accept invitation</Submit></form>
      ) : (
        <div className="flex gap-2"><Link className="btn flex-1" href={`/get-started?next=${next}`}>Create account</Link><Link className="btn-2 flex-1" href={`/sign-in?next=${next}`}>Sign in</Link></div>
      )}
    </AuthCard>
  );
}
