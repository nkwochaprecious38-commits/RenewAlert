import Link from "next/link";
import { AuthCard } from "@/components/auth-card";
import { Submit } from "@/components/submit";
import { signIn } from "../actions";

export const metadata = { title: "Sign in" };

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string; ok?: string; next?: string }> }) {
  const p = await searchParams;
  return (
    <AuthCard title="Sign in" sub="Welcome back to your contract workspace." params={p}>
      <form action={signIn} className="space-y-4">
        <input type="hidden" name="next" value={p.next ?? "/app"} />
        <label className="block"><span className="label">Work email</span><input className="input" type="email" name="email" autoComplete="email" required /></label>
        <label className="block"><span className="label">Password</span><input className="input" type="password" name="password" autoComplete="current-password" required /></label>
        <Submit className="btn w-full">Sign in</Submit>
      </form>
      <div className="mt-4 flex justify-between text-sm">
        <Link className="text-brand hover:underline" href="/forgot-password">Forgot password?</Link>
        <Link className="text-brand hover:underline" href={`/get-started${p.next ? `?next=${encodeURIComponent(p.next)}` : ""}`}>Get started</Link>
      </div>
    </AuthCard>
  );
}
