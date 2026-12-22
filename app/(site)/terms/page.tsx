import { Doc } from "@/components/site/simple";
export const metadata = { title: "Terms of Service" };
export default function Page() {
  return <Doc title="Terms of Service" sections={[["Using the service", "You must provide accurate account details, keep your password secure and use RenewAlert lawfully."], ["Your content", "You keep ownership of what you upload. You permit us to store and process it to provide the service."], ["Not legal advice", "Summaries, suggestions and reminders are aids. You are responsible for checking your contracts and meeting your deadlines."], ["Plans and payment", "Paid plans are billed through Stripe at the listed price. Contact us to cancel."], ["Availability and liability", "The service is provided as is, without guaranteed uptime, to the extent the law allows."], ["Changes", "We may update these terms and will post the current version here."]]} />;
}
