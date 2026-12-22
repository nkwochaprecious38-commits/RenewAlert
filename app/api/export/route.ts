import { getContext } from "@/lib/context";
import { renewalInfo } from "@/lib/dates";
import { csvCell } from "@/lib/csv";

export async function GET() {
  const { supabase, org } = await getContext();
  const { data } = await supabase.from("ra_contracts").select("*").eq("org_id", org.id).order("title").limit(2000);
  const head = ["Title", "Counterparty", "Type", "Status", "Value", "Currency", "Effective", "Term ends", "Notice by", "Auto-renew"];
  const rows = (data ?? []).map((c) => {
    const i = renewalInfo(c);
    return [c.title, c.counterparty, c.contract_type, c.status, c.value, c.currency, c.effective_date, i?.end ?? c.end_date, i?.noticeBy, c.auto_renew ? "yes" : "no"];
  });
  return new Response([head, ...rows].map((r) => r.map(csvCell).join(",")).join("\r\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="renewalert-contracts.csv"' },
  });
}
