import Link from "next/link";
import { Flash, Logo } from "./ui";

export function AuthCard({ title, sub, params, children }: { title: string; sub: string; params: { error?: string; ok?: string }; children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface px-4 py-12">
      <Link href="/" aria-label="RenewAlert home" className="mb-8"><Logo /></Link>
      <div className="card w-full max-w-md p-8">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="mb-6 mt-1 text-sm text-muted">{sub}</p>
        <Flash params={params} />
        {children}
      </div>
    </main>
  );
}
