// src/components/sections/TestimonialsSection.tsx
import { Star, Quote } from "lucide-react";

const testimonials = [
  { q: "Picked up a stained silk saree on Friday, looked brand new by Sunday. Genuinely impressed.", a: "Ananya R.", c: "Bengaluru" },
  { q: "I run a boutique hotel and these folks turned around 80 kg of linen in a single day. Lifesavers.", a: "Rohit M.", c: "Jaipur" },
  { q: "WhatsApp pickup, transparent pricing, no surprise charges. This is how laundry should be.", a: "Priya S.", c: "Mumbai" },
];

/** Customer testimonials section with star ratings. */
export function Testimonials() {
  return (
    <section className="py-24 md:py-32 px-5 bg-[var(--primary)] text-[var(--primary-foreground)] relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[var(--coral)]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-[var(--butter)]/20 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-14 gap-6 flex-wrap">
          <h2 className="font-display font-medium text-4xl md:text-6xl leading-[1.02] tracking-[-0.03em] max-w-2xl text-[var(--background)]">
            <span className="text-[var(--background)]">Real customers,</span>{" "}
            <em className="italic text-[var(--butter)]">honest words</em>.
          </h2>
          <div className="flex items-center gap-1.5">
            <div className="flex text-[var(--butter)]">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <span className="font-display text-2xl font-bold ml-2">4.9</span>
            <span className="text-[var(--primary-foreground)]/70 text-sm">/ 12,400 reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-[var(--background)] text-foreground rounded-3xl p-7 shadow-soft hover:-translate-y-1 transition-transform"
              style={{ transform: `rotate(${i === 1 ? "0deg" : i === 0 ? "-1deg" : "1deg"})` }}
            >
              <Quote className="w-7 h-7 text-[var(--coral)] mb-4" />
              <p className="font-display text-xl leading-snug mb-6">"{t.q}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-[var(--ink)]/10">
                <div
                  className="w-10 h-10 rounded-full"
                  style={{ background: `oklch(0.72 0.18 ${30 + i * 20})` }}
                />
                <div>
                  <div className="font-bold text-sm">{t.a}</div>
                  <div className="text-xs text-muted-foreground">{t.c}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
