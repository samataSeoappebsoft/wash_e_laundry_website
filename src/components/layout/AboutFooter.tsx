// src/components/layout/AboutFooter.tsx

/** About page footer with brand info, service/company/help columns, and copyright. */
export function AboutFooter() {
  return (
    <footer className="border-t border-[var(--ink)]/10 bg-[var(--surface)]">

      <div className="max-w-7xl mx-auto px-5 py-16 grid md:grid-cols-12 gap-10">

        <div className="md:col-span-5">
          <div className="font-display text-2xl font-bold">
            Dhulai &amp; Co.
          </div>

          <p className="mt-4 text-sm text-muted-foreground max-w-sm leading-relaxed">
            Premium laundry &amp; dry cleaning, washed with love and delivered with care across India.
          </p>
        </div>

        <div className="md:col-span-2 text-sm">
          <div className="font-mono-cap text-[11px] text-[var(--coral)] mb-3">
            Services
          </div>
          <p>Wash &amp; Fold</p>
          <p>Dry Cleaning</p>
          <p>Shoe Care</p>
          <p>Steam Iron</p>
        </div>

        <div className="md:col-span-2 text-sm">
          <div className="font-mono-cap text-[11px] text-[var(--coral)] mb-3">
            Company
          </div>
          <p>About</p>
          <p>Careers</p>
          <p>Franchise</p>
        </div>

        <div className="md:col-span-3 text-sm">
          <div className="font-mono-cap text-[11px] text-[var(--coral)] mb-3">
            Help
          </div>
          <p>Contact</p>
          <p>FAQ</p>
          <p>Support</p>
        </div>

      </div>

      <div className="border-t border-[var(--ink)]/10 text-xs text-muted-foreground py-5 text-center">
        © {new Date().getFullYear()} Dhulai &amp; Co. · Made with care in India
      </div>

    </footer>
  );
}
