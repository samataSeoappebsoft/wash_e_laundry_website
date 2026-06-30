// src/components/sections/MarqueeSection.tsx

/** Scrolling marquee band with trust signals. */
export function Marquee() {
  const items = [
    "Eco-friendly detergents",
    "Free doorstep pickup",
    "48-hour turnaround",
    "100% garment safety",
  ];
  return (
    <section className="border-y border-[var(--ink)]/10 bg-[var(--ink)] text-[var(--background)] overflow-hidden">
      <div className="flex marquee gap-12 py-4 whitespace-nowrap">
        {[...items, ...items].map((t, i) => (
          <div key={i} className="inline-flex items-center gap-3 font-display italic text-2xl md:text-3xl text-[var(--butter)]">
            {t}
            <span className="w-2 h-2 rounded-full bg-[var(--coral)]" />
          </div>
        ))}
      </div>
    </section>
  );
}
