import { Submit } from "@/components/submit";
import { send } from "./actions";

export const metadata = { title: "Contact us" };

export default async function Page({ searchParams }: { searchParams: Promise<{ sent?: string; failed?: string }> }) {
  const p = await searchParams;
  return (
    <section className="sec grid-lines bg-warm"><div className="wrap grid gap-12 lg:grid-cols-2">
      <div><h1 className="h1">Contact us</h1><p className="lead mt-4">Ask about plans, report a problem or request cancellation. We read every message.</p></div>
      <div className="rounded-lg bg-white p-7 text-ink">
        {p.sent ? <p role="status" className="font-semibold">Thank you. Your message has been received.</p> : (
          <form action={send} className="space-y-3">
            {p.failed && <p role="alert" className="text-sm text-red-700">Your message could not be sent. Please try again later.</p>}
            <input className="input" name="name" placeholder="Name" aria-label="Name" required maxLength={120} />
            <input className="input" type="email" name="email" placeholder="Work email" aria-label="Work email" required maxLength={200} />
            <input className="input" name="company" placeholder="Company" aria-label="Company" maxLength={120} />
            <textarea className="input" name="message" rows={5} placeholder="How can we help?" aria-label="Message" required maxLength={4000} />
            <input name="website" className="hidden" tabIndex={-1} autoComplete="off" />
            <Submit className="cta w-full">Send message</Submit>
          </form>
        )}
      </div>
    </div></section>
  );
}
