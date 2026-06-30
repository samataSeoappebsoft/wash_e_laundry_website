import { Announcement } from "@/components/layout/Announcement";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { AboutWhatsAppFab } from "@/components/layout/AboutWhatsAppFab";

import { FinalCta } from "@/components/sections/FinalCtaSection";

import { ContactHero } from "@/components/sections/ContactHeroSection";
import { ContactOptions } from "@/components/sections/ContactOptionsSection";
import { ContactForm } from "@/components/sections/ContactFormSection";
import { ServiceAreas } from "@/components/sections/ServiceAreasSection";
import { BackToTopFab } from "@/components/layout/BackToTopFab";
import { WhatsAppFab } from "@/components/layout";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-paper text-foreground font-sans antialiased overflow-x-hidden">
      <Announcement />
      <Nav />

      <main>
        <ContactHero />

        <ContactOptions />

        <ContactForm />

        {/* <ServiceAreas /> */}

        <div className="my-24" />

        <FinalCta />
      </main>

      <Footer />
      <BackToTopFab />
      <WhatsAppFab />
    </div>
  );
}
