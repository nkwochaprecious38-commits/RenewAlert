import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL } from "@/lib/env";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "RenewAlert — Never miss a contract renewal", template: "%s · RenewAlert" },
  description: "Contract repository, renewal alerts, drafting, approvals and e-signature in one workspace.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
