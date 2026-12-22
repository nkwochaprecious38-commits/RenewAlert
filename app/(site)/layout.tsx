import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <div className="site"><Header /><main>{children}</main><Footer /></div>;
}
