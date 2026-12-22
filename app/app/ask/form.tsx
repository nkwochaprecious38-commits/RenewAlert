"use client";
import { useActionState } from "react";
import { Submit } from "@/components/submit";
import { ask } from "./actions";

export function AskForm({ enabled }: { enabled: boolean }) {
  const [state, action] = useActionState(ask, null);
  return (
    <div className="max-w-3xl space-y-4">
      <form action={action} className="card space-y-3 p-5">
        <textarea className="input" name="question" rows={3} required aria-label="Question" placeholder="Which contracts auto-renew in the next quarter?" />
        <Submit disabled={!enabled}>Ask</Submit>
      </form>
      <div aria-live="polite">
        {state?.error && <p className="card p-4 text-sm text-red-700">{state.error}</p>}
        {state?.answer && <div className="card p-5"><p className="mb-2 font-semibold">{state.question}</p><p className="whitespace-pre-wrap text-sm">{state.answer}</p></div>}
      </div>
    </div>
  );
}
