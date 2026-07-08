// src/components/sections/ServicesHeroSection.tsx

import {
  ArrowRight,
  Shirt,
  Sparkles,
  WashingMachine,
  Sofa,
  Footprints,
  CheckCircle2,
  Clock3,
} from "lucide-react";

export function ServicesHero() {
  return (
    <section className="relative overflow-hidden pt-10 md:pt-16 lg:pt-20 pb-16 md:pb-24 px-5">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        <div className="absolute top-20 left-10 w-80 h-80 rounded-full bg-[var(--coral)]/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[var(--butter)]/30 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16 items-center relative z-10">
        {/* LEFT CONTENT */}
        <div className="lg:col-span-7">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--coral)]/10 border border-[var(--coral)]/20 text-[var(--coraldark)] font-mono-cap text-[15px] mb-6 md:mb-8">
            <span className="w-2 h-2 rounded-full bg-[var(--coral)] animate-pulse" />
            Professional Laundry & Dry Cleaning Services
          </div>

          {/* Heading */}
          <h1 className="font-display font-semibold text-[40px] sm:text-[52px] md:text-[64px] lg:text-[72px] leading-[1.05] tracking-[-0.03em]">
            Professional Laundry Services
            <br />
            <span className="italic text-[var(--coral)]">
              for every fabric and every need
            </span>
          </h1>

          {/* Paragraph */}
          <p className="mt-6 md:mt-8 max-w-xl md:max-w-2xl text-[15px] md:text-lg text-muted-foreground leading-7 md:leading-8">
            Wash E is more than a laundry service. It is care you never have to
            think twice about. Every fabric is handled with precision and
            delivered on time with consistent quality and attention.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="#services-grid"
              className="group inline-flex items-center justify-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-6 py-4 rounded-full font-semibold shadow-soft hover:-translate-y-1 transition"
            >
              Explore Services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#book"
              className="inline-flex items-center justify-center gap-2 bg-[var(--card)] border border-[var(--ink)]/10 px-6 py-4 rounded-full font-semibold shadow-soft hover:-translate-y-1 transition"
            >
              Book Pickup
            </a>
          </div>

          {/* Stats */}
          <div className="mt-10 md:mt-12 flex flex-col sm:flex-row gap-6 sm:gap-10">
            <div>
              <div className="font-display text-3xl md:text-4xl text-[var(--primary)]">
                72h+
              </div>
              <div className="text-sm text-muted-foreground">
                Standard Turnaround
              </div>
            </div>

            <div>
              <div className="font-display text-3xl md:text-4xl text-[var(--primary)]">
                50K+
              </div>
              <div className="text-sm text-muted-foreground">
                Orders Processed
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT VISUAL (hidden on mobile + tablet for clarity) */}
        <div className="hidden lg:block lg:col-span-5 relative h-[600px]">
          {/* Main Card */}
          <div className="absolute top-0 left-0 w-72 bg-[var(--card)] rounded-[32px] p-6 shadow-pop rotate-[-4deg]">
            <div className="aspect-[4/5] rounded-[24px] bg-gradient-to-br from-[var(--butter)] via-white to-[var(--coral)]/20 flex items-center justify-center">
              <WashingMachine
                className="w-20 h-20 text-[var(--primary)]"
                strokeWidth={1.5}
              />
            </div>

            <div className="mt-5">
              <div className="font-mono-cap text-[11px] text-muted-foreground uppercase tracking-[0.12em]">
                Most Popular
              </div>
              <div className="font-display text-xl md:text-2xl font-bold mt-1">
                Wash & Fold
              </div>
            </div>
          </div>

          {/* Dry Clean */}
          <div className="absolute top-8 right-0 w-52 bg-[var(--ink)] text-[var(--background)] rounded-3xl p-5 shadow-pop-coral rotate-3">
            <Sparkles className="w-8 h-8 text-[var(--butter)] mb-3" />
            <div className="font-display text-2xl md:text-3xl font-bold">
              Dry Clean
            </div>
            <div className="text-xs text-[var(--background)]/70 mt-2">
              Premium garment care
            </div>
          </div>

          {/* Services List */}
          <div className="absolute top-56 right-6 w-64 bg-[var(--card)] rounded-3xl p-5 shadow-pop rotate-2">
            <div className="font-display text-lg font-bold">
              Services Included
            </div>

            <div className="mt-4 space-y-3">
              {[
                "Dry Cleaning",
                "Steam Ironing",
                "Shoe Laundry",
                "Curtain Cleaning",
              ].map((service) => (
                <div key={service} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[var(--primary)]" />
                  {service}
                </div>
              ))}
            </div>
          </div>

          {/* Icons Card */}
          <div className="absolute bottom-0 left-0 w-72 bg-[var(--card)] rounded-3xl p-6 shadow-pop rotate-[-2deg]">
            <div className="flex items-center justify-between">
              <span className="font-mono-cap text-[11px] text-[var(--primary)] uppercase">
                Specialized Care
              </span>
              <Clock3 className="w-4 h-4 text-[var(--primary)]" />
            </div>

            <div className="grid grid-cols-4 gap-4 mt-6">
              <div className="flex flex-col items-center">
                <Shirt className="w-7 h-7 text-[var(--coral)]" />
                <span className="text-[10px] mt-2">Clothes</span>
              </div>

              <div className="flex flex-col items-center">
                <Footprints className="w-7 h-7 text-[var(--coral)]" />
                <span className="text-[10px] mt-2">Shoes</span>
              </div>

              <div className="flex flex-col items-center">
                <Sofa className="w-7 h-7 text-[var(--coral)]" />
                <span className="text-[10px] mt-2">Carpets</span>
              </div>

              <div className="flex flex-col items-center">
                <Sparkles className="w-7 h-7 text-[var(--coral)]" />
                <span className="text-[10px] mt-2">Curtains</span>
              </div>
            </div>
          </div>

          {/* Floating label */}
          <div className="absolute bottom-36 right-2 tape px-3 py-1 font-mono-cap text-[10px] font-bold shadow-soft rotate-6">
            trusted by 50k+ customers
          </div>
        </div>
      </div>
    </section>
  );
}
