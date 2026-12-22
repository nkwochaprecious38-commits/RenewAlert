import Link from "next/link";
import { Logo } from "@/components/ui";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 text-center">
      <Logo />
      <h1 className="mt-10 text-4xl font-extrabold">Never miss a contract renewal</h1>
      <p className="mt-4 text-muted">Keep every agreement, deadline, draft and signature in one workspace.</p>
      <div className="mt-8 flex justify-center gap-3"><Link className="btn" href="/get-started">Get started</Link><Link className="btn-2" href="/sign-in">Sign in</Link></div>
    </main>
  );
}
