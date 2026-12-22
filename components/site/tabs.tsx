"use client";
import Link from "next/link";
import { useState } from "react";
import { Art } from "./blocks";

const TABS = [
  { tab: "Draft & Review", title: "Move agreements forward without losing control", text: "Start from your own templates, fill the merge fields, and ask the assistant for clause wording or review notes. Every saved change to the text keeps the earlier version, and a changed document needs approval again.", href: "/ai-legal-assistant", prompt: "Suggest a termination for convenience clause", chips: ["Draft", "Review", "Approve"], lines: ["Merge fields from templates", "Suggestions never overwrite your text", "Earlier versions kept", "Named approvers"] },
  { tab: "Contract Intelligence", title: "Turn documents into information you can use", text: "Upload a PDF or Word file and have the key terms read for you: parties, dates, renewal wording, notice period, value and notable clauses. You stay in charge, because extraction only fills fields you left empty.", href: "/contract-intelligence", prompt: "Read this agreement and find the key terms", chips: ["Upload", "Extract", "Verify"], lines: ["Counterparty and type", "Effective and end dates", "Notice period and renewal term", "Clauses with a risk rating"] },
  { tab: "Contract Automation", title: "Give every request a clear path", text: "Colleagues raise a request with the background you need. Assign it, set a priority and due date, discuss it in comments, then turn the work into a draft, an approval and a signing link.", href: "/contract-automation", prompt: "We need a services agreement by Friday", chips: ["Request", "Assign", "Sign"], lines: ["Intake with priority and due date", "Board by status", "Approval before signature", "Private signing link"] },
  { tab: "Renewals & Obligations", title: "Act while you still have a choice", text: "The date that matters is the last day you can give notice. RenewAlert calculates it from the term and notice period, rolls auto-renewals forward, and raises reminders as the window closes.", href: "/contract-intelligence/contract-renewal-management-software", prompt: "What needs a decision this quarter?", chips: ["Track", "Alert", "Decide"], lines: ["Last day to give notice", "Auto-renewal rolls forward", "Reminders at 90, 60, 30, 14, 7 and 0 days", "Add to your calendar"] },
  { tab: "Reporting & Analytics", title: "See the shape of your portfolio", text: "Look ahead twelve months of term endings, break contracts down by type, status and counterparty, and export the register to a spreadsheet whenever finance asks.", href: "/contract-intelligence/analytics", prompt: "Show terms ending in the next year", chips: ["Filter", "Chart", "Export"], lines: ["Twelve-month renewal outlook", "Contracts by type and status", "Top counterparties", "CSV export"] },
];

export function Tabs() {
  const [i, setI] = useState(0);
  const t = TABS[i];
  return (
    <>
      <select className="glass mt-8 w-full p-3 md:hidden" value={i} onChange={(e) => setI(Number(e.target.value))} aria-label="Capability">
        {TABS.map((x, n) => <option key={x.tab} value={n} className="text-ink">{x.tab}</option>)}
      </select>
      <div className="mt-10 hidden flex-wrap gap-2 md:flex" role="tablist">{TABS.map((x, n) => (
        <button key={x.tab} role="tab" aria-selected={n === i} onClick={() => setI(n)} className={`cursor-pointer rounded border px-5 py-3 text-[15px] ${n === i ? "border-brand bg-brand/30 font-bold" : "border-white/20 hover:border-white/50"}`}>{x.tab}</button>
      ))}</div>
      <div role="tabpanel" className="glass mt-6 grid items-center gap-8 p-6 md:p-10 lg:grid-cols-2">
        <div><p className="eyebrow">{t.tab}</p><h3 className="h3">{t.title}</h3><p className="mt-5 leading-7 text-white/85">{t.text}</p><Link href={t.href} className="more mt-6">Explore this capability</Link></div>
        <Art prompt={t.prompt} chips={t.chips} lines={t.lines} />
      </div>
    </>
  );
}
