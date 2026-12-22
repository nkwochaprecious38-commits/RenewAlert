import { signOut } from "../(auth)/actions";

export const metadata = { title: "Setup required" };

export default function Page() {
  return (
    <main className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="text-2xl font-bold">You are signed in, but the database is not ready</h1>
      <p className="mt-3 text-muted">The workspace tables could not be reached. The site owner needs to run the scripts in <code>supabase/migrations</code> in the Supabase SQL editor, then you can reload.</p>
      <div className="mt-6 flex justify-center gap-3">
        <a className="btn" href="/app">Try again</a>
        <form action={signOut}><button className="btn-2">Sign out</button></form>
      </div>
    </main>
  );
}
