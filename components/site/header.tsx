"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MENUS } from "@/content/nav";
import { Logo } from "../ui";

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(null); setMobile(false); }, [path]);
  return (
    <header className="sticky top-0 z-40 bg-night text-white" onKeyDown={(e) => e.key === "Escape" && setOpen(null)} onMouseLeave={() => setOpen(null)}>
      <div className="wrap !max-w-[1240px] flex h-16 items-center gap-6">
        <Link href="/" aria-label="RenewAlert home"><Logo light /></Link>
        <nav className="hidden flex-1 items-center gap-1 lg:flex" aria-label="Main">
          {MENUS.map((m) => (
            <div key={m.label} className="relative" onMouseEnter={() => setOpen(m.label)}>
              <button className="cursor-pointer rounded-md border border-transparent px-3 py-2 text-[15px] font-medium hover:border-brand" aria-expanded={open === m.label} onClick={() => setOpen(open === m.label ? null : m.label)}>
                {m.label} <span aria-hidden className="text-accent">⌄</span>
              </button>
              {open === m.label && (
                <div className={`absolute left-0 top-full grid gap-1 rounded-lg border border-white/15 bg-[#14103d] p-3 shadow-2xl ${m.links.length > 5 ? "w-[520px] grid-cols-2" : "w-72"}`}>
                  {m.links.map(([label, href, note]) => (
                    <Link key={href} href={href} className="rounded-md px-3 py-2 text-sm font-medium hover:bg-white/10">{label}{note && <span className="block text-xs font-normal text-white/60">{note}</span>}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/pricing" className="px-3 py-2 text-[15px] font-medium hover:text-accent">Pricing</Link>
        </nav>
        <div className="ml-auto hidden gap-3 sm:flex">
          <Link href="/sign-in" className="cta !border-white/60 !bg-transparent !px-4 !py-2 !text-sm">Sign in</Link>
          <Link href="/get-started" className="cta !px-4 !py-2 !text-sm">Get started</Link>
        </div>
        <button className="ml-auto cursor-pointer text-2xl text-accent sm:ml-0 lg:hidden" aria-label="Menu" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>{mobile ? "✕" : "☰"}</button>
      </div>
      {mobile && (
        <nav className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 px-5 py-4 lg:hidden" aria-label="Mobile">
          {MENUS.map((m) => (
            <details key={m.label} className="border-b border-white/10 py-3">
              <summary className="cursor-pointer font-semibold">{m.label}</summary>
              {m.links.map(([label, href]) => <Link key={href} href={href} className="block py-2 pl-4 text-white/80">{label}</Link>)}
            </details>
          ))}
          <Link href="/pricing" className="block py-3 font-semibold">Pricing</Link>
          <div className="mt-4 grid gap-3"><Link href="/get-started" className="cta">Get started</Link><Link href="/sign-in" className="cta !border-white/60 !bg-transparent">Sign in</Link></div>
        </nav>
      )}
    </header>
  );
}
