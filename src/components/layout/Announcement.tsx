/** Top announcement bar with promo code and contact info. */
export function Announcement() {
  return (
    <div
      className="
        fixed top-0 left-0 right-0
        z-[999]
        bg-[var(--ink)]
        text-[var(--background)]
        font-mono-cap
      "
    >
      <div
        className="
          max-w-7xl mx-auto
          px-3 sm:px-5
          h-8 sm:h-9 md:h-10
          flex items-center justify-center sm:justify-between
          gap-2 sm:gap-4
          text-[9px] xs:text-[10px] sm:text-[11px] md:text-xs
          whitespace-nowrap
        "
      >
        {/* Left */}
        <span className="hidden md:block">
          Free Pickup Across Kolkata & Surrounding Areas
        </span>

        {/* Center */}
        <span className="flex items-center gap-1.5 sm:gap-2 text-center">
          <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[var(--coral)] pulse-dot" />

          <span>
            Professional Laundry Care{" "}
            <b className="text-[var(--butter)]">WASH_E LAUNDRY</b>
          </span>
        </span>

        {/* Right */}
        <span className="hidden md:block">
+91 94777 74315
        </span>
      </div>
    </div>
  );
}