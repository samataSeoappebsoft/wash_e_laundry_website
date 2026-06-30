// src/components/sections/AboutValuesSection.tsx

import {
  ShieldCheck,
  Clock3,
  Leaf,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";

export function AboutValues() {
  const values = [
    {
      icon: ShieldCheck,
      title: "Quality First",
      description:
        "Every garment receives expert attention, fabric specific care, and rigorous quality checks before delivery.",
    },
    {
      icon: Clock3,
      title: "Reliable Turnaround",
      description:
        "Fast pickups, streamlined processing, and on time delivery that fits modern lifestyles.",
    },
    {
      icon: Leaf,
      title: "Eco Conscious Care",
      description:
        "We use responsible cleaning practices and premium detergents that are gentler on fabrics and the environment.",
    },
    {
      icon: HeartHandshake,
      title: "Customer Trust",
      description:
        "Built on transparency, consistency, and genuine care for every customer and every order.",
    },
  ];

  return (
    <section className="relative py-28 px-5 bg-[var(--surface-2)]/40 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-20 left-10 w-56 h-56 rounded-full bg-[var(--butter)]/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-[var(--coral)]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Heading Section */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--coral)]/10 border border-[var(--coral)]/20 text-[var(--coral)] font-mono-cap text-[11px] uppercase tracking-[0.25em]">
            Our Values
          </div>

          <h2 className="mt-6 font-display text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.95] tracking-[-0.03em] text-[var(--ink)]">
            Principles that guide
            <br />
            every garment we touch.
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-muted-foreground mx-auto">
            We believe pristineness isn't a luxury - it's a standard. Wash-E
            brings institutional-grade laundry care to corporates, hotels,
            hostels, and businesses across the city. Every pickup, every
            delivery, every fold - is The Art of Pristine. And soon, that art
            comes to your doorstep too.
          </p>
        </div>

        {/* Values Grid */}
        <div className="mt-20 grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                key={value.title}
                className="group relative bg-[var(--card)] border border-[var(--ink)]/10 rounded-[2rem] p-8 shadow-soft hover:-translate-y-2 hover:shadow-pop transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-[var(--coral)]/10 border border-[var(--coral)]/20 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[var(--coral)]" />
                </div>

                {/* Title */}
                <h3 className="mt-6 font-display text-2xl text-[var(--ink)]">
                  {value.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>

                {/* Bottom Link */}
                <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-[var(--primary)] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-[2rem] border border-[var(--coral)]/0 group-hover:border-[var(--coral)]/20 transition-all duration-300 pointer-events-none" />
              </article>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <div className="mt-20 max-w-5xl mx-auto">
          <div className="bg-[var(--card)] border border-[var(--ink)]/10 rounded-[2rem] p-8 md:p-10 text-center shadow-soft">
            <p className="font-display text-2xl md:text-3xl leading-tight text-[var(--ink)]">
              Great laundry is not just about clean clothes.
              <br />
              It is about delivering confidence, convenience, and care to every
              household we serve.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
