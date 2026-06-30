// src/components/layout/AboutAnnouncement.tsx

/** About page announcement bar with promo and contact info. */
export function AboutAnnouncement() {
  return (
    <div className="bg-[var(--ink)] text-[var(--background)] text-[11px] md:text-xs font-mono-cap">
      <div className="max-w-7xl mx-auto px-5 h-9 flex items-center justify-between">
        <span>Free pickup across 40+ cities</span>
        <span className="text-[var(--butter)]">
          First order 45% OFF · DHULAI20
        </span>
        <span>+91 81890 38398</span>
      </div>
    </div>
  );
}
