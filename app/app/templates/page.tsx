import { Submit } from "@/components/submit";
import { Empty, Flash, PageHeader } from "@/components/ui";
import { canEdit, getContext } from "@/lib/context";
import { mergeFields } from "@/lib/merge";
import { deleteTemplate, draftFromTemplate, saveTemplate } from "./actions";

function Editor({ t }: { t?: { id: string; name: string; category: string; body: string } }) {
  return (
    <form action={saveTemplate} className="mt-3 space-y-3">
      <input type="hidden" name="id" value={t?.id ?? ""} />
      <div className="grid gap-3 md:grid-cols-2"><input className="input" name="name" placeholder="Template name" aria-label="Name" defaultValue={t?.name} required /><input className="input" name="category" placeholder="Category" aria-label="Category" defaultValue={t?.category} /></div>
      <textarea className="input font-mono" name="body" rows={10} aria-label="Body" defaultValue={t?.body} placeholder="Use {{field_name}} for values filled in per draft." required />
      <Submit>Save template</Submit>
    </form>
  );
}

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string; ok?: string }> }) {
  const { supabase, org, role } = await getContext();
  const { data } = await supabase.from("ra_templates").select("*").eq("org_id", org.id).order("name");
  return (
    <>
      <PageHeader title="Templates" sub="Standard paper with merge fields, ready to turn into drafts." />
      <Flash params={await searchParams} />
      {canEdit(role) && <details className="card mb-6 p-4"><summary className="cursor-pointer font-semibold text-brand">New template</summary><Editor /></details>}
      {!data?.length && <Empty title="No templates yet." />}
      <div className="grid gap-4 lg:grid-cols-2">{(data ?? []).map((t) => (
        <section key={t.id} className="card p-5">
          <p className="text-xs font-semibold uppercase text-brand">{t.category}</p><h2 className="font-semibold">{t.name}</h2>
          <p className="mt-2 line-clamp-3 text-sm text-muted">{t.body}</p>
          {canEdit(role) && (
            <div className="mt-4 space-y-3 text-sm">
              <details><summary className="cursor-pointer font-semibold text-brand">Create draft</summary>
                <form action={draftFromTemplate} className="mt-3 space-y-2">
                  <input type="hidden" name="id" value={t.id} />
                  <input className="input" name="title" placeholder="Draft title" aria-label="Draft title" />
                  {mergeFields(t.body).map((k) => <label key={k} className="block"><span className="label capitalize">{k.replaceAll("_", " ")}</span><input className="input" name={`field_${k}`} /></label>)}
                  <Submit>Create draft</Submit>
                </form>
              </details>
              <details><summary className="cursor-pointer">Edit template</summary><Editor t={t} />
                <form action={deleteTemplate} className="mt-2"><input type="hidden" name="id" value={t.id} /><button className="text-red-700">Delete template</button></form>
              </details>
            </div>
          )}
        </section>
      ))}</div>
    </>
  );
}
