import { getContext } from "./context";
import { alertWindow, renewalInfo, fmtDate } from "./dates";

/** Creates any due reminders for the signed-in user. Idempotent. */
export async function syncNotifications() {
  const { supabase, org, user } = await getContext();
  const { data } = await supabase.from("ra_contracts")
    .select("id, title, end_date, auto_renew, renewal_term_months, notice_period_days, status")
    .eq("org_id", org.id).eq("status", "active").not("end_date", "is", null).limit(2000);
  const rows = (data ?? []).flatMap((c) => {
    const info = renewalInfo(c);
    const w = info && alertWindow(info.daysToNotice);
    if (!info || w === null) return [];
    return [{ org_id: org.id, user_id: user.id, contract_id: c.id, kind: `notice-${w}`, due_date: info.noticeBy,
      title: `${c.title}: ${c.auto_renew ? "cancel or renegotiate" : "decide on renewal"} by ${fmtDate(info.noticeBy)}` }];
  });
  if (rows.length) await supabase.from("ra_notifications").upsert(rows, { onConflict: "user_id,contract_id,kind,due_date", ignoreDuplicates: true });
}
