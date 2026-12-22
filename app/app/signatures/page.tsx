import Link from "next/link";
import { Badge, Empty, Flash, PageHeader } from "@/components/ui";
import { canEdit, getContext } from "@/lib/context";
import { fmtDate } from "@/lib/dates";
import { SITE_URL } from "@/lib/env";
import { voidSignature } from "./actions";

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string; ok?: string }> }) {
  const { supabase, org, role } = await getContext();
  const { data } = await supabase.from("ra_signatures").select("*").eq("org_id", org.id).order("created_at", { ascending: false }).limit(300);
  return (
    <>
      <PageHeader title="Signatures" sub="Share each private link with its signer. Status updates as soon as they respond." />
      <Flash params={await searchParams} />
      {!data?.length ? <Empty title="Nothing has been sent for signature." href="/app/drafts" cta="Open drafts" /> : (
        <div className="space-y-3">{data.map((s) => (
          <div key={s.id} className="card p-4 text-sm">
            <div className="flex flex-wrap justify-between gap-2"><Link className="font-semibold hover:text-brand" href={`/app/drafts/${s.draft_id}`}>{s.document_title}</Link><Badge value={s.status} /></div>
            <p className="text-muted">{s.signer_name} · {s.signer_email} · sent {fmtDate(s.created_at)}{s.signed_at && ` · ${s.status} ${fmtDate(s.signed_at)}`}{s.signed_name && ` as “${s.signed_name}”`}</p>
            {s.status === "pending" && canEdit(role) && (
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <input className="input max-w-xl flex-1" readOnly value={`${SITE_URL}/sign/${s.token}`} aria-label="Signing link" />
                <form action={voidSignature}><input type="hidden" name="id" value={s.id} /><button className="btn-2">Void</button></form>
              </div>
            )}
          </div>
        ))}</div>
      )}
    </>
  );
}
