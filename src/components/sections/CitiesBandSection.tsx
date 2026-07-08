// src/components/sections/CitiesBandSection.tsx
import { MapPin } from "lucide-react";

const cities = [
  // "Mumbai", "Delhi", "Bengaluru", "Hyderabad", "Pune",
  "Kolkata", "Hooghly",
];

const stats = [
  { v: "2", l: "Store across West Bengal" },
  { v: "02", l: "Cities served" },
  { v: "2.1M", l: "Garments cleaned" },
  { v: "4.9★", l: "Customer rating" },
];

/** Cities coverage section with stats and store locator. */
export function CitiesBand() {
  return (
    <section id="stores" className="py-24 md:py-32 px-5">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <div className="font-mono-cap text-[15px] text-[var(--coraldark)] mb-4">Coverage · 2 cities.. More Coming Soon</div>
          <h2 className="font-display font-medium text-4xl md:text-5xl leading-[1.02] tracking-[-0.03em]">
            A neighbourhood store, <em className="italic text-[var(--primary)]">right around the corner</em>.
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed max-w-md">
            Serving customers through our 2 flagship stores with ambitious expansion plans ahead. Interested in owning a Wash-e Laundry franchise? Partner with us and bring a trusted laundry brand to your city. Contact our team to explore franchise opportunities.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-5">
            {stats.map((s) => (
              <div key={s.l}>
                <div className="font-display text-4xl md:text-5xl font-bold text-[var(--primary)]">{s.v}</div>
                <div className="font-mono-cap text-[11px] text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>

        </div>

       <div className="lg:col-span-7">
  <div className="grid grid-cols-3 sm:grid-cols-3 gap-3">
    {cities.map((city, i) => (
      <div
        key={city}
        className={`rounded-2xl p-5 border border-[var(--ink)]/10 transition-all hover:-translate-y-1 hover:border-[var(--coral)]/50 hover:shadow-soft cursor-pointer ${
          i % 5 === 0
            ? "bg-[var(--butter)]/40"
            : "bg-[var(--card)]"
        }`}
      >
        <div className="font-display text-xl font-bold">{city}</div>
        <div className="font-mono-cap text-[9px] text-muted-foreground mt-1">
          {12 + i * 7} stores
        </div>
      </div>
    ))}
  </div>

  <div className="mt-6">
    <a
      href="/contact"
      className="inline-flex items-center gap-2 bg-[var(--ink)] text-[var(--background)] px-6 py-3.5 rounded-full font-semibold transition-transform hover:-translate-y-0.5"
    >
      <MapPin className="w-4 h-4" />
      Become a Franchise Partner
    </a>
  </div>
</div>
      </div>
    </section>
  );
}
