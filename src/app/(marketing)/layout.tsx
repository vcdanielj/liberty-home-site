import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";

import { StickyCta } from "@/components/layout/StickyCta";

/**
 * Marketing layout group — wraps all public-facing pages
 * with the full navigation shell (header, footer, sticky elements).
 */
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>

      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <MobileBottomBar />
      <StickyCta />
    </>
  );
}
