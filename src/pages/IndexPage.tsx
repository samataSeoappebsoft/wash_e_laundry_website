// src/pages/IndexPage.tsx
import { Announcement } from "../components/layout/Announcement";
import { Nav } from "../components/layout/Nav";
import { Footer } from "../components/layout/Footer";
import { WhatsAppFab } from "../components/layout/WhatsAppFab";
import { JsonLd } from "../components/sections/JsonLdSection";
import { Hero } from "../components/sections/HeroSection";
import { Marquee } from "../components/sections/MarqueeSection";
import { Trust } from "../components/sections/TrustSection";
import { Services } from "../components/sections/ServicesSection";
import { Process } from "../components/sections/ProcessSection";
import { CitiesBand } from "../components/sections/CitiesBandSection";
import { Testimonials } from "../components/sections/TestimonialsSection";
import { Faq } from "../components/sections/FaqSection";
import { FinalCta } from "../components/sections/FinalCtaSection";
import { BackToTopFab } from "@/components/layout/BackToTopFab";

export default function IndexPage() {
  return (
    <div className="min-h-screen bg-paper text-foreground font-sans antialiased overflow-x-hidden">
      <JsonLd />
      <Announcement />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Trust />
        <Services />
        <Process />
        <CitiesBand />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <BackToTopFab />
      <WhatsAppFab />
    </div>
  );
}
