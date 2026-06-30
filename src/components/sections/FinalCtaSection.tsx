// src/components/sections/FinalCtaSection.tsx
import { ArrowRight, MessageCircle, Phone } from "lucide-react";

/** Final call-to-action banner with pickup, WhatsApp and phone links. */
export function FinalCta() {
  return (
    <section id="book" className="px-5 pb-24">
      <div className="max-w-7xl mx-auto rounded-[2.5rem] bg-[var(--ink)] text-[var(--background)] p-10 md:p-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(var(--butter) 1.2px, transparent 1.2px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <div className="font-mono-cap text-[11px] text-[var(--coral)] mb-5">
              Get started today
            </div>
            <h2 className="font-display font-medium text-5xl md:text-7xl leading-[0.98] tracking-[-0.03em] heading">
              Your hamper is{" "}
              <em className="italic text-[var(--butter)]">heavy</em>.
              <br />
              Let us carry it.
            </h2>
            <p className="mt-6 text-[var(--background)]/70 max-w-lg leading-relaxed">
              Schedule a free pickup in under a minute. First order? Get flat
              45% off with code <b className="text-[var(--butter)]">WASH-E45%</b>
              .
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <a
              href="#book"
              className="inline-flex items-center justify-center gap-2 bg-[var(--coral)] text-white px-6 py-4 rounded-full font-semibold transition-transform hover:-translate-y-0.5"
            >
              Schedule free pickup
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/9477774315?text=Hi"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-4 rounded-full font-semibold transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp us instead
            </a>
            <a
              href="tel:+91 9477774315"
              className="inline-flex items-center justify-center gap-2 border border-[var(--background)]/20 text-[var(--background)] px-6 py-4 rounded-full font-semibold hover:bg-[var(--background)]/10 transition-colors"
            >
              <Phone className="w-4 h-4" />
            9477774315
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
