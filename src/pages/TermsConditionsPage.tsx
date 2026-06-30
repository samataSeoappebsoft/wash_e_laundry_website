// src/pages/IndexPage.tsx
import { Announcement } from "../components/layout/Announcement";
import { Nav } from "../components/layout/Nav";
import { Footer } from "../components/layout/Footer";
import { WhatsAppFab } from "../components/layout/WhatsAppFab";
import { JsonLd } from "../components/sections/JsonLdSection";
import { Faq } from "../components/sections/FaqSection";
import { FinalCta } from "../components/sections/FinalCtaSection";
import { BackToTopFab } from "@/components/layout/BackToTopFab";
import TermsConditions from "@/components/sections/TermsConditions";

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen bg-paper text-foreground font-sans antialiased overflow-x-hidden">
      <JsonLd />
      <Announcement />
      <Nav />
      <main>
        <TermsConditions />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <BackToTopFab />
      <WhatsAppFab />
    </div>
  );
}
