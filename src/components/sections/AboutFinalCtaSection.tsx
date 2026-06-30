// src/components/sections/AboutFinalCtaSection.tsx
import { ArrowRight } from "lucide-react";

/** About page final call-to-action banner. */
export function AboutFinalCta() {
  return (
    <section id="cta" className="px-5 py-24">

      <div className="max-w-7xl mx-auto rounded-[2.5rem] bg-[var(--ink)] text-[var(--background)] p-12 md:p-16 relative overflow-hidden shadow-pop-coral">

        {/* texture like homepage */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(var(--butter) 1.2px, transparent 1.2px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative text-center">

          <h2 className="font-display text-5xl md:text-6xl">
            Ready for <em className="italic text-[var(--butter)]">clean comfort</em>?
          </h2>

          <p className="mt-4 text-[var(--background)]/70">
            Book your pickup in under 30 seconds.
          </p>

          <a
            href="#"
            className="mt-8 inline-flex items-center gap-2 bg-[var(--coral)] text-white px-7 py-4 rounded-full font-semibold shadow-soft hover:-translate-y-1 transition"
          >
            Book Pickup Now
            <ArrowRight className="w-4 h-4" />
          </a>

        </div>

      </div>
    </section>
  );
}
