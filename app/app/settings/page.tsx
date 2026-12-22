import { Submit } from "@/components/submit";
import { Flash, PageHeader } from "@/components/ui";
import { getContext, isAdmin } from "@/lib/context";
import { changePassword, saveProfile, saveWorkspace } from "./actions";

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string; ok?: string }> }) {
  const { org, role, user, fullName } = await getContext();
  return (
    <>
      <PageHeader title="Settings" sub={user.email} />
      <Flash params={await searchParams} />
      <div className="grid max-w-3xl gap-4">
        <form action={saveProfile} className="card space-y-3 p-5"><h2 className="font-semibold">Profile</h2><input className="input" name="full_name" defaultValue={fullName} aria-label="Full name" /><Submit>Save profile</Submit></form>
        <form action={saveWorkspace} className="card space-y-3 p-5"><h2 className="font-semibold">Workspace</h2><input className="input" name="name" defaultValue={org.name} aria-label="Workspace name" required readOnly={!isAdmin(role)} />{isAdmin(role) && <Submit>Save workspace</Submit>}</form>
        <form action={changePassword} className="card space-y-3 p-5"><h2 className="font-semibold">Password</h2><input className="input" type="password" name="current" placeholder="Current password" aria-label="Current password" autoComplete="current-password" required /><input className="input" type="password" name="password" placeholder="New password" aria-label="New password" autoComplete="new-password" minLength={8} required /><Submit>Change password</Submit></form>
      </div>
    </>
  );
}
