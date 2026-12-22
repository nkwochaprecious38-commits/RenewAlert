export const TYPES = ["NDA", "Services", "SaaS subscription", "Lease", "Vendor", "Customer", "Employment", "Licence", "Other"];

type C = Partial<Record<string, any>>;
export function ContractFields({ c = {}, people }: { c?: C; people: { user_id: string; email: string; full_name: string }[] }) {
  const types = c.contract_type && !TYPES.includes(c.contract_type) ? [c.contract_type, ...TYPES] : TYPES;
  const field = (label: string, name: string, props: object = {}) => (
    <label className="block"><span className="label">{label}</span><input className="input" name={name} defaultValue={c[name] ?? ""} {...props} /></label>
  );
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {field("Title", "title", { maxLength: 200, placeholder: "Left blank, the file name is used" })}
      {field("Counterparty", "counterparty")}
      <label className="block"><span className="label">Type</span><select className="input" name="contract_type" defaultValue={c.contract_type ?? "Other"}>{types.map((t) => <option key={t}>{t}</option>)}</select></label>
      <label className="block"><span className="label">Status</span><select className="input" name="status" defaultValue={c.status ?? "active"}>{["active", "draft", "expired", "terminated"].map((s) => <option key={s} value={s}>{s}</option>)}</select></label>
      {field("Effective date", "effective_date", { type: "date" })}
      {field("End or renewal date", "end_date", { type: "date" })}
      {field("Notice period (days)", "notice_period_days", { type: "number", min: 0, max: 730, defaultValue: c.notice_period_days ?? 30 })}
      {field("Renewal term (months)", "renewal_term_months", { type: "number", min: 1, max: 120 })}
      {field("Total value", "value", { type: "number", min: 0, step: "0.01" })}
      {field("Currency", "currency", { maxLength: 3, defaultValue: c.currency ?? "USD" })}
      <label className="block"><span className="label">Owner</span><select className="input" name="owner_id" defaultValue={c.owner_id ?? ""}><option value="">Unassigned</option>{people.map((p) => <option key={p.user_id} value={p.user_id}>{p.full_name || p.email}</option>)}</select></label>
      {field("Tags (comma separated)", "tags", { defaultValue: (c.tags ?? []).join(", ") })}
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="auto_renew" defaultChecked={!!c.auto_renew} /> Renews automatically</label>
    </div>
  );
}
