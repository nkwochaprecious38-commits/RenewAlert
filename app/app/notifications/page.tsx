import Link from "next/link";
import { Empty, PageHeader } from "@/components/ui";
import { getContext } from "@/lib/context";
import { fmtDate } from "@/lib/dates";
import { markRead } from "./actions";

export default async function Page() {
  const { supabase, org, user } = await getContext();
  const { data } = await supabase.from("ra_notifications").select("*").eq("org_id", org.id).eq("user_id", user.id).order("created_at", { ascending: false }).limit(100);
  return (
    <>
      <PageHeader title="Notifications" sub="Reminders at 90, 60, 30, 14, 7 and 0 days before each notice deadline.">
        <form action={markRead}><button className="btn-2">Mark all read</button></form>
      </PageHeader>
      {!data?.length ? <Empty title="No reminders yet." /> : (
        <div className="card divide-y divide-line">{data.map((n) => (
          <Link key={n.id} href={`/app/contracts/${n.contract_id}`} className={`block p-4 text-sm hover:bg-surface ${n.read_at ? "text-muted" : "font-semibold"}`}>
            {n.title}<span className="block text-xs font-normal text-muted">Deadline {fmtDate(n.due_date)}</span>
          </Link>
        ))}</div>
      )}
    </>
  );
}
