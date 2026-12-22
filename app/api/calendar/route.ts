import { getContext } from "@/lib/context";
import { renewalInfo } from "@/lib/dates";
import { calendar } from "@/lib/ics";

export async function GET(request: Request) {
  const { supabase, org } = await getContext();
  const id = new URL(request.url).searchParams.get("contract");
  let q = supabase.from("ra_contracts").select("*").eq("org_id", org.id).limit(2000);
  if (id) q = q.eq("id", id);
  const { data } = await q;
  const events = (data ?? []).flatMap((c) => {
    const i = renewalInfo(c);
    return i ? [{ id: c.id, date: i.noticeBy, title: `Renewal notice due: ${c.title}` }] : [];
  });
  return new Response(calendar(events), { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="renewals.ics"' } });
}
