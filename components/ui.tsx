import Link from "next/link";
import type { ReactNode } from "react";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      {/* Replace public/logo.svg with the official logo file. */}
      <img src="/logo.svg" alt="" width={32} height={32} />
      <span className={`text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>RenewAlert</span>
    </span>
  );
}

export function PageHeader({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div><h1 className="text-2xl font-bold text-ink">{title}</h1>{sub && <p className="mt-1 text-sm text-muted">{sub}</p>}</div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

export function Flash({ params }: { params: { error?: string; ok?: string } }) {
  if (params.error) return <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{params.error}</p>;
  if (params.ok) return <p role="status" className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">{params.ok}</p>;
  return null;
}

const TONES: Record<string, string> = {
  active: "bg-green-100 text-green-800", signed: "bg-green-100 text-green-800", approved: "bg-green-100 text-green-800", done: "bg-green-100 text-green-800",
  draft: "bg-slate-100 text-slate-700", new: "bg-blue-100 text-blue-800", in_progress: "bg-blue-100 text-blue-800", sent: "bg-blue-100 text-blue-800",
  in_review: "bg-amber-100 text-amber-800", pending: "bg-amber-100 text-amber-800", waiting: "bg-amber-100 text-amber-800", medium: "bg-amber-100 text-amber-800",
  high: "bg-red-100 text-red-800", urgent: "bg-red-100 text-red-800", rejected: "bg-red-100 text-red-800", declined: "bg-red-100 text-red-800", expired: "bg-red-100 text-red-800",
};
export const Badge = ({ value }: { value: string }) => (
  <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${TONES[value] ?? "bg-slate-100 text-slate-700"}`}>{value.replace("_", " ")}</span>
);

export const Empty = ({ title, href, cta }: { title: string; href?: string; cta?: string }) => (
  <div className="card p-10 text-center text-sm text-muted">
    <p>{title}</p>
    {href && <Link href={href} className="btn mt-4">{cta}</Link>}
  </div>
);
