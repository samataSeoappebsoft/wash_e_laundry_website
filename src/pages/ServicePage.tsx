// src/pages/ServicePage.tsx

import { Announcement } from "../components/layout/Announcement";
import { Nav } from "../components/layout/Nav";
import { Footer } from "../components/layout/Footer";
import { AboutWhatsAppFab } from "../components/layout/AboutWhatsAppFab";
import { JsonLd, FinalCta } from "../components/sections";
import { ServicesGrid } from "../components/sections/ServicesGridSection";
import { Testimonials } from "../components/sections";
import { ServiceProcess } from "../components/sections/ServiceProcessSection";
import { ServicesHero } from "../components/sections/ServicesHeroSection";
import { ServicesIntro } from "../components/sections/ServicesIntroSection";
import { WhatsAppFab } from "@/components/layout";
import { BackToTopFab } from "@/components/layout/BackToTopFab";

export default function ServicePage() {
  return (
    <div className="min-h-screen bg-paper text-foreground font-sans antialiased overflow-x-hidden">
      <JsonLd />
      <Announcement />
      <Nav />
      <main>
        <ServicesHero />
        <ServicesIntro />
        <ServicesGrid />
        <ServiceProcess />
        <Testimonials />
        <div className="my-24" />
        <FinalCta />
      </main>
      <Footer />
      <BackToTopFab />
      <WhatsAppFab />
    </div>
  );
}
