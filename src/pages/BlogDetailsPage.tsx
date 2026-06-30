import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Announcement } from "@/components/layout/Announcement";
import { BlogContent } from "@/components/sections/BlogContent";

export default function BlogDetailsPage() {
  return (
    <div className="min-h-screen bg-paper text-foreground">
      <Announcement />
      <Nav />

      <main>
        <BlogContent />
      </main>

      <Footer />
    </div>
  );
}