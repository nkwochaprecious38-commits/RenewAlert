"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV = [
  ["Overview", [["Dashboard", "/app"], ["Notifications", "/app/notifications"]]],
  ["Contracts", [["Repository", "/app/contracts"], ["Renewals", "/app/renewals"], ["Ask AI", "/app/ask"], ["Reports", "/app/reports"]]],
  ["Workflow", [["Requests", "/app/requests"], ["Drafts", "/app/drafts"], ["Templates", "/app/templates"], ["Signatures", "/app/signatures"]]],
  ["Account", [["Team", "/app/team"], ["Settings", "/app/settings"], ["Billing", "/app/billing"]]],
] as const;

export function Nav({ unread }: { unread: number }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="btn-2 ml-auto lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>Menu</button>
      <nav className={`${open ? "block" : "hidden"} w-full lg:block`}>
        {NAV.map(([group, items]) => (
          <div key={group} className="mt-4">
            <p className="px-3 text-xs font-semibold uppercase tracking-wider text-muted">{group}</p>
            {items.map(([label, href]) => {
              const active = href === "/app" ? path === href : path.startsWith(href);
              return (
                <Link key={href} href={href} onClick={() => setOpen(false)}
                  className={`mt-0.5 flex justify-between rounded-lg px-3 py-2 text-sm font-medium ${active ? "bg-brand/10 text-brand" : "hover:bg-surface"}`}>
                  {label}
                  {label === "Notifications" && unread > 0 && <span className="rounded-full bg-brand px-2 text-xs text-white">{unread}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </>
  );
}
