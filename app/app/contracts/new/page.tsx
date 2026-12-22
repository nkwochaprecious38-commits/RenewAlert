import { ContractFields } from "@/components/contract-fields";
import { Submit } from "@/components/submit";
import { Flash, PageHeader } from "@/components/ui";
import { members } from "@/lib/context";
import { aiConfigured } from "@/lib/gemini";
import { createContract } from "../actions";

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  return (
    <>
      <PageHeader title="Add contract" sub="Upload a file, paste text, or just record the key dates." />
      <Flash params={await searchParams} />
      <form action={createContract} className="card max-w-4xl space-y-5 p-6">
        <label className="block"><span className="label">Document (PDF, DOCX or TXT, up to 10 MB)</span><input className="input" type="file" name="file" accept=".pdf,.docx,.txt" /></label>
        <label className="block"><span className="label">Or paste contract text</span><textarea className="input" name="text_content" rows={4} /></label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="analyze" defaultChecked={aiConfigured()} disabled={!aiConfigured()} />
          {aiConfigured() ? "Extract key terms with AI (uses 1 AI action)" : "AI extraction is unavailable until an AI key is configured"}
        </label>
        <ContractFields people={await members()} />
        <Submit>Save contract</Submit>
      </form>
    </>
  );
}
