import { Cta, Faq, Head, Hero, Strip } from "@/components/site/blocks";

export const metadata = { title: "Security" };
const LAYERS = [["Infrastructure", "Data is held in Supabase (PostgreSQL and object storage), which encrypts data in transit and at rest."], ["Customer data", "Row-level security in the database limits every query to the signed-in user's own workspace."], ["Application", "Server-side checks, same-site redirects only, anti-framing headers and private keys that never reach the browser."], ["Organisation", "Four roles control who can view, edit and administer. Plan and billing fields cannot be changed by users."], ["Documents", "Files are private and downloaded through links that expire after ten minutes. Signing links are long random tokens that can be voided."]];

export default function Page() {
  return (
    <>
      <Hero center eyebrow="Security" title={<span className="hl">Built for sensitive documents</span>} intro="Here is what protects your contracts today, stated plainly. RenewAlert does not currently hold independent security certifications." />
      <Strip items={["Row-level security", "Private storage", "Expiring links", "Role-based access", "HTTPS"]} />
      <section className="sec bg-ember"><div className="wrap"><Head eyebrow="Controls at every layer" accent="" rest="Built for security, honest about scope." />
        <div className="mt-10 grid gap-4 md:grid-cols-2">{LAYERS.map(([t, d]) => <div key={t} className="glass p-7"><h3 className="text-2xl font-semibold">{t}</h3><p className="mt-3 leading-7 text-white/85">{d}</p></div>)}</div></div></section>
      <Faq items={[["Which certifications do you hold?", "None at present for RenewAlert itself. Our providers publish their own."], ["Can another customer see my contracts?", "No. Database and storage rules separate workspaces."], ["Is my text sent to AI?", "Only when you use an AI feature, and then to Google's Gemini API."], ["How do I delete data?", "Delete contracts in the app, or contact us to remove a workspace."], ["How do I report a vulnerability?", "Use the contact form and mark the message as security."]]} />
      <Cta />
    </>
  );
}
