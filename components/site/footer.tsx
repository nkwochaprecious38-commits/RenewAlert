import Link from "next/link";
import { FOOTER } from "@/content/nav";
import { Logo } from "../ui";

export function Footer() {
  return (
    <footer className="bg-indigo py-12 text-white">
      <div className="wrap grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-[repeat(5,1fr)_1.5fr]">
        {FOOTER.map(([title, links]) => (
          <div key={title}>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-widest">{title}</h2>
            <ul className="space-y-2 text-[13px]">{links.map(([l, h]) => <li key={h}><Link className="hover:text-accent" href={h}>{l}</Link></li>)}</ul>
          </div>
        ))}
        <div className="col-span-2 md:col-span-1"><Logo light /><p className="mt-3 text-[13px] text-white/75">Contracts, renewal dates and signatures in one workspace.</p>
          <div className="mt-4 flex gap-3"><Link href="/get-started" className="cta !px-4 !py-2 !text-sm">Get started</Link><Link href="/sign-in" className="cta !border-white/60 !bg-transparent !px-4 !py-2 !text-sm">Sign in</Link></div>
        </div>
      </div>
      <div className="wrap mt-12 flex flex-wrap gap-x-8 gap-y-2 text-[13px] text-white/80">
        <span>©{new Date().getFullYear()} RenewAlert</span><Link href="/terms">Terms of Service</Link><Link href="/privacy">Privacy</Link><Link href="/security">Security</Link>
      </div>
    </footer>
  );
}
