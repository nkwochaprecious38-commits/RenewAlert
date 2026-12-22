import { notFound } from "next/navigation";
import { Submit } from "@/components/submit";
import { Logo } from "@/components/ui";
import { fmtDate } from "@/lib/dates";
import { supabaseServer } from "@/lib/supabase/server";
import { sign } from "./actions";

export const metadata = { title: "Sign document", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(token)) notFound();
  const supabase = await supabaseServer();
  const { data } = await supabase.rpc("ra_get_signature", { p_token: token });
  const s = data?.[0];
  if (!s) notFound();
  return (
    <main className="min-h-screen bg-surface px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <Logo />
        <article className="card mt-6 p-6 md:p-10"><h1 className="mb-4 text-2xl font-bold">{s.document_title}</h1><div className="whitespace-pre-wrap font-serif leading-7">{s.document_body}</div></article>
        {s.status === "pending" ? (
          <form action={sign} className="card mt-4 space-y-3 p-6">
            <input type="hidden" name="token" value={token} />
            <label className="block"><span className="label">Type your full legal name to sign</span><input className="input" name="name" placeholder={s.signer_name} /></label>
            <label className="flex gap-2 text-sm"><input type="checkbox" name="consent" /> I agree that typing my name is my electronic signature.</label>
            <div className="flex gap-2"><Submit name="intent" value="sign">Sign document</Submit><Submit className="btn-2" name="intent" value="decline">Decline</Submit></div>
          </form>
        ) : (
          <p className="card mt-4 p-6 text-center font-semibold">
            {s.status === "signed" ? `Signed by ${s.signed_name} on ${fmtDate(s.signed_at)}.` : s.status === "declined" ? "This request was declined." : "This request was cancelled by the sender."}
          </p>
        )}
      </div>
    </main>
  );
}
