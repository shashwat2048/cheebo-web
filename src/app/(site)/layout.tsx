import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Linkrunner } from "@/components/linkrunner";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
      <Linkrunner token={process.env.LINKRUNNER_WEB_TOKEN?.trim() || undefined} />
    </>
  );
}
