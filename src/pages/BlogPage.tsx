import { Nav } from "../components/layout/Nav";
import { Footer } from "../components/layout/Footer";
import { BlogHero } from "../components/sections/BlogHero";
import { BlogGrid } from "../components/sections/BlogGrid";
import { Announcement } from "../components/layout/Announcement";
import { WhatsAppFab } from "../components/layout/";
import { Testimonials } from "../components/sections/TestimonialsSection";
import { Faq } from "../components/sections/FaqSection";
import { FinalCta } from "../components/sections";
import { JsonLd } from "../components/sections/JsonLdSection";
import { BackToTopFab } from "@/components/layout/BackToTopFab";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-paper text-foreground">
      <JsonLd />
      <Announcement />
      <Nav />
      <main>
        <BlogHero />
        <BlogGrid />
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
