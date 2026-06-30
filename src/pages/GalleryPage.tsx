import { Announcement } from "@/components/layout/Announcement";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { AboutWhatsAppFab } from "@/components/layout/AboutWhatsAppFab";

import { Testimonials } from "@/components/sections/TestimonialsSection";
import { FinalCta } from "@/components/sections/FinalCtaSection";

import { GalleryHero } from "@/components/sections/GalleryHeroSection";
import { GalleryShowcase } from "@/components/sections/GalleryShowcaseSection";
import { GalleryBeforeAfter } from "@/components/sections/GalleryBeforeAfterSection";
import { GalleryBehindScenes } from "@/components/sections/GalleryBehindScenesSection";
// import { GalleryProcess } from "@/components/sections/GalleryProcessSection";
import { GalleryFeaturedWork } from "@/components/sections/GalleryFeaturedWorkSection";
import { BackToTopFab } from "@/components/layout/BackToTopFab";
import { WhatsAppFab } from "@/components/layout";

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-paper text-foreground font-sans antialiased overflow-x-hidden">
      <Announcement />
      <Nav />

      <main>
        <GalleryHero />

        <GalleryShowcase />

        <GalleryBeforeAfter />

        <GalleryBehindScenes />

        {/* <GalleryProcess /> */}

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
