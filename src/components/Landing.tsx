import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "../utils/cn";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { DigitalMarketplace } from "./DigitalMarketplace";
import { AffiliateProducts } from "./AffiliateProducts";
import { AboutTalvoren, BusinessSolutions, Contact } from "./BrandSections";
import { Problem } from "./Problem";
import { WhatsInside } from "./WhatsInside";
import { HowItWorks } from "./HowItWorks";
import { ProductDemo } from "./ProductDemo";
import { WhoItsFor } from "./WhoItsFor";
import { Pricing } from "./Pricing";
import { Faq } from "./Faq";
import { FinalCta } from "./FinalCta";
import { Footer } from "./Footer";

export function Landing() {
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-ink font-sans text-white">
      <Navbar />
      <main>
        <Hero />
        <DigitalMarketplace />
        <AffiliateProducts />
        <BusinessSolutions />
        <AboutTalvoren />
        <Contact />
        <Problem />
        <WhatsInside />
        <HowItWorks />
        <ProductDemo />
        <WhoItsFor />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />

      {/* sticky mobile CTA */}
      <div
        className={cn(
          "fixed inset-x-3 bottom-3 z-40 transition-all duration-500 md:hidden",
          showSticky
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-24 opacity-0"
        )}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <a
          href="https://paystack.com/buy/ai-business-in-a-box-medmdr"
          className="btn-primary w-full px-5 py-4 text-sm shadow-[0_16px_50px_-10px_rgba(124,92,255,0.9)]"
        >
          Get AI Business-in-a-Box
          <ArrowRight className="size-4" />
        </a>
      </div>
    </div>
  );
}
