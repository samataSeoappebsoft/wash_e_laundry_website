// src/pages/AboutPage.tsx
import { AboutWhatsAppFab } from "../components/layout/AboutWhatsAppFab";
import { AboutHero } from "../components/sections/AboutHeroSection";
import { AboutStory } from "../components/sections/AboutStorySection";
import { AboutValues } from "../components/sections/AboutValuesSection";
import { FinalCta, JsonLd, Testimonials } from "../components/sections";
import { Footer } from "../components/layout/Footer";
import { Announcement } from "../components/layout/Announcement";
import { Nav } from "../components/layout/Nav";
import { BackToTopFab } from "@/components/layout/BackToTopFab";
import { WhatsAppFab } from "@/components/layout";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-paper text-foreground font-sans antialiased overflow-x-hidden">
      <JsonLd />
      <Announcement />
      <Nav />
      <main>
        <AboutHero />
        <AboutStory />
        <AboutValues />
        <Testimonials />
        <div className="m-25"></div>
        <FinalCta />
      </main>
      <Footer />
      <BackToTopFab />
      <WhatsAppFab />
    </div>
  );
}
