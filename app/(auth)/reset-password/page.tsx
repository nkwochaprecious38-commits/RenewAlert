import { AuthCard } from "@/components/auth-card";
import { Submit } from "@/components/submit";
import { updatePassword } from "../actions";

export const metadata = { title: "Choose a new password" };

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  return (
    <AuthCard title="Choose a new password" sub="At least 8 characters." params={await searchParams}>
      <form action={updatePassword} className="space-y-4">
        <label className="block"><span className="label">New password</span><input className="input" type="password" name="password" minLength={8} autoComplete="new-password" required /></label>
        <Submit className="btn w-full">Update password</Submit>
      </form>
    </AuthCard>
  );
}
