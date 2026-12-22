import { PageHeader } from "@/components/ui";
import { aiConfigured } from "@/lib/gemini";
import { AskForm } from "./form";

export default function Page() {
  return (
    <>
      <PageHeader title="Ask AI" sub={aiConfigured() ? "Questions answered from your own contract records. Verify important answers." : "Unavailable until an AI key is configured on the server."} />
      <AskForm enabled={aiConfigured()} />
    </>
  );
}
