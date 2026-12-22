import Link from "next/link";
import { Nav } from "@/components/app-shell";
import { Logo } from "@/components/ui";
import { getContext } from "@/lib/context";
import { syncNotifications } from "@/lib/notify";
import { signOut } from "../(auth)/actions";

export const metadata = { title: "Workspace", robots: { index: false } };

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { supabase, org, user, fullName } = await getContext();
  await syncNotifications();
  const { count } = await supabase.from("ra_notifications").select("id", { count: "exact", head: true })
    .eq("user_id", user.id).eq("org_id", org.id).is("read_at", null);
  return (
    <div className="min-h-screen bg-surface lg:flex">
      <aside className="flex flex-wrap content-start items-center border-b border-line bg-white p-4 lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
        <Link href="/app"><Logo /></Link>
        <Nav unread={count ?? 0} />
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-white px-4 py-3 md:px-8">
          <p className="text-sm font-semibold">{org.name} <span className="ml-2 rounded-full bg-surface px-2 py-0.5 text-xs capitalize text-muted">{org.plan} plan</span></p>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-muted">{fullName || user.email}</span>
            <form action={signOut}><button className="btn-2">Sign out</button></form>
          </div>
        </header>
        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
