import Link from "next/link";
import { AuthCard } from "@/components/auth-card";
import { Submit } from "@/components/submit";
import { signUp } from "../actions";

export const metadata = { title: "Get started" };

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const p = await searchParams;
  return (
    <AuthCard title="Get started" sub="Create your workspace. No card required for the free plan." params={p}>
      <form action={signUp} className="space-y-4">
        <input type="hidden" name="next" value={p.next ?? "/app"} />
        <label className="block"><span className="label">Full name</span><input className="input" name="full_name" autoComplete="name" required maxLength={120} /></label>
        <label className="block"><span className="label">Company</span><input className="input" name="company" autoComplete="organization" required maxLength={120} /></label>
        <label className="block"><span className="label">Work email</span><input className="input" type="email" name="email" autoComplete="email" required /></label>
        <label className="block"><span className="label">Password</span><input className="input" type="password" name="password" autoComplete="new-password" minLength={8} required /></label>
        <Submit className="btn w-full">Create account</Submit>
      </form>
      <p className="mt-4 text-center text-sm text-muted">Already have an account? <Link className="text-brand hover:underline" href="/sign-in">Sign in</Link></p>
    </AuthCard>
  );
}
