import Link from "next/link";
import { AuthCard } from "@/components/auth-card";
import { Submit } from "@/components/submit";
import { requestReset } from "../actions";

export const metadata = { title: "Reset password" };

export default async function Page({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  return (
    <AuthCard title="Reset your password" sub="We will email you a secure link." params={await searchParams}>
      <form action={requestReset} className="space-y-4">
        <label className="block"><span className="label">Work email</span><input className="input" type="email" name="email" required /></label>
        <Submit className="btn w-full">Send reset link</Submit>
      </form>
      <p className="mt-4 text-center text-sm"><Link className="text-brand hover:underline" href="/sign-in">Back to sign in</Link></p>
    </AuthCard>
  );
}
