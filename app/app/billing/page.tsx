import { PageHeader } from "@/components/ui";
import { getContext } from "@/lib/context";
import { checkoutUrl, LIMITS, PLANS } from "@/lib/plans";

function Meter({ label, used, max }: { label: string; used: number; max: number }) {
  return (
    <div className="card p-5"><p className="text-sm text-muted">{label}</p><p className="text-2xl font-bold">{used} <span className="text-sm font-normal text-muted">of {max}</span></p>
      <div className="mt-2 h-2 rounded bg-brand/15"><div className="h-2 rounded bg-brand" style={{ width: `${Math.min(100, (used / max) * 100)}%` }} /></div>
    </div>
  );
}

export default async function Page() {
  const { supabase, org, user, role } = await getContext();
  const period = new Date().toISOString().slice(0, 7);
  const [c, m, u] = await Promise.all([
    supabase.from("ra_contracts").select("id", { count: "exact", head: true }).eq("org_id", org.id),
    supabase.from("ra_members").select("user_id", { count: "exact", head: true }).eq("org_id", org.id),
    supabase.from("ra_usage").select("ai_actions").eq("org_id", org.id).eq("period", period).maybeSingle(),
  ]);
  const limit = LIMITS[org.plan];
  return (
    <>
      <PageHeader title="Billing" sub={`Current plan: ${org.plan}${org.subscription_status !== "none" ? ` (${org.subscription_status})` : ""}`} />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Meter label="Contracts" used={c.count ?? 0} max={limit.contracts} />
        <Meter label="Team members" used={m.count ?? 0} max={limit.seats} />
        <Meter label="AI actions this month" used={u.data?.ai_actions ?? 0} max={limit.ai} />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">{PLANS.map((p) => (
        <section key={p.id} className={`card flex flex-col p-6 ${org.plan === p.id ? "border-brand ring-2 ring-brand/30" : ""}`}>
          <h2 className="text-lg font-bold">{p.name}</h2><p className="text-sm text-muted">{p.blurb}</p>
          <p className="my-4 text-4xl font-extrabold">${p.price}<span className="text-sm font-normal text-muted">/month</span></p>
          <ul className="mb-6 flex-1 space-y-1 text-sm">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
          {org.plan === p.id ? <span className="btn-2">Current plan</span>
            : role === "owner" && p.link ? <a className="btn" href={checkoutUrl(p.link, org.id, user.email!)}>Upgrade to {p.name}</a>
            : <span className="text-sm text-muted">Only the workspace owner can upgrade.</span>}
        </section>
      ))}</div>
      <p className="mt-4 text-sm text-muted">Your plan changes once Stripe confirms the payment. Returning from checkout alone does not activate it.</p>
    </>
  );
}
