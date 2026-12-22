import { Art, Cta, Faq, Hero } from "@/components/site/blocks";

export const metadata = { title: "Integrations" };
const ITEMS = [["Google Calendar", "Calendar", "Import notice deadlines from an .ics export."], ["Microsoft Outlook", "Calendar", "Add renewal deadlines with a week-ahead alert."], ["Apple Calendar", "Calendar", "Open the exported file to add your dates."], ["Microsoft Word", "Documents", "Upload .docx files and have their text read."], ["PDF", "Documents", "Upload text-based PDFs for search and analysis."], ["Excel", "Spreadsheets", "Open the CSV export of your register."], ["Google Sheets", "Spreadsheets", "Import the CSV for your own reporting."], ["Stripe", "Billing", "Secure checkout for paid plans."], ["Google Gemini", "AI", "Powers extraction, drafting help and Ask AI."]];

export default function Page() {
  return (
    <>
      <Hero eyebrow="Integrations" title="Works with the tools you already open" intro="RenewAlert exchanges files and dates with your calendar, documents and spreadsheets through open formats. There are no direct CRM or chat connectors yet." art={<Art prompt="Send my deadlines to my calendar" chips={["Import", "Export", "Pay"]} lines={["Calendar files", "Word and PDF", "CSV", "Stripe checkout"]} />} />
      <section className="sec"><div className="wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{ITEMS.map(([name, type, text]) => (
        <article key={name}><div className="grid h-32 place-items-center rounded bg-[#f8f4ee] text-2xl font-bold text-ink">{name}</div><p className="mt-3 inline-block rounded bg-[#d9d5ff] px-2 text-xs font-bold text-ink">{type}</p><h2 className="mt-2 font-bold">{name}</h2><p className="mt-1 text-white/80">{text}</p></article>
      ))}</div></section>
      <Faq items={[["Is there a public API?", "Not yet."], ["Does calendar sync update automatically?", "No. Export again after dates change."], ["Do you connect to Salesforce or Slack?", "Not at present."]]} />
      <Cta />
    </>
  );
}
