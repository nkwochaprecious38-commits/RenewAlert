import { Doc } from "@/components/site/simple";
export const metadata = { title: "Privacy" };
export default function Page() {
  return <Doc title="Privacy" sections={[["What we collect", "Account details, the content you add, signer names and emails you enter, and messages sent through the contact form."], ["How we use it", "To run the service, secure it, handle payments and answer you."], ["Who processes it", "Supabase for database, sign-in and files; Stripe for payments; Google Gemini when you use AI features; and our hosting provider."], ["Cookies", "We use cookies needed to keep you signed in and to show a temporary AI suggestion."], ["Your choices", "You can edit or delete your content, and contact us to access or erase your account data."]]} />;
}
