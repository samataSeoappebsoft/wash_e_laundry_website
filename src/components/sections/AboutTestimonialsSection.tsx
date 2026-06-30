// src/components/sections/AboutTestimonialsSection.tsx
import { Quote } from "lucide-react";

/** About page testimonials section with customer quotes. */
export function AboutTestimonials() {
  const data = [
    { q: "My silk saree came back brand new. It felt expensive again.", a: "Ananya R.", c: "Bengaluru" },
    { q: "Pickup is always on time and delivery feels premium.", a: "Rohit M.", c: "Jaipur" },
    { q: "Zero hassle, very clean process, totally reliable.", a: "Priya S.", c: "Mumbai" },
  ];

  return (
    <section className="py-24 md:py-32 px-5 bg-[var(--primary)] text-[var(--primary-foreground)] relative overflow-hidden">

      {/* glow like homepage */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[var(--coral)]/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-[var(--butter)]/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">

        <h2 className="font-display text-5xl md:text-6xl mb-12">
          What customers <em className="italic text-[var(--butter)]">feel</em>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {data.map((t, i) => (
            <div
              key={i}
              className="bg-[var(--background)] text-foreground rounded-3xl p-7 shadow-soft hover:-translate-y-1 transition relative"
              style={{ transform: `rotate(${i === 1 ? "0deg" : i === 0 ? "-1deg" : "1deg"})` }}
            >
              <Quote className="w-6 h-6 text-[var(--coral)] mb-4" />

              <p className="font-display text-xl leading-snug mb-6">
                "{t.q}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-[var(--ink)]/10">
                <div className="w-10 h-10 rounded-full bg-[var(--coral)]/40" />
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
