import { Faq } from "@/components/site/blocks";
export const metadata = { title: "Help and support" };
export default function Page() {
  return (
    <>
      <section className="sec grid-lines bg-warm"><div className="wrap"><h1 className="h1">Help and support</h1><p className="lead mt-4">How to do the common things. Still stuck? Use the contact page.</p></div></section>
      <Faq items={[["How do I add a contract?", "Sign in, open Repository and choose Add contract. Upload a file, paste text or enter the dates."], ["Why is there no reminder?", "A reminder needs an active contract with an end date, within 90 days of its notice deadline."], ["How do I invite a colleague?", "Open Team, create an invitation and send them the link. They sign up with the invited email."], ["How do I send for signature?", "Open a draft, complete any merge fields, enter the signer and create the link."], ["I forgot my password", "Choose Forgot password on the sign-in page."], ["Why are AI buttons disabled?", "AI has not been configured on the server, or your allowance for the month is used."]]} />
    </>
  );
}
