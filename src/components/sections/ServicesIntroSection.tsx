// src/components/sections/ServicesIntro.tsx

import { ArrowRight } from "lucide-react";

export function ServicesIntro() {
  return (
    <section className="py-32 px-5">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--butter)] border border-[var(--ink)]/10 font-mono-cap text-[11px] text-[var(--primary)] mb-6">
              OUR SERVICES
            </div>

            <h2 className="font-display text-[clamp(2.5rem,5vw,4.8rem)] leading-[0.95] tracking-[-0.03em] text-[var(--ink)]">
              Complete Laundry,
              <br />
              Dry Cleaning &
              <br />
              <span className="italic text-[var(--coral)]">
                Fabric Care Solutions
              </span>
            </h2>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-5">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Wash-E exists for one reason: to take laundry completely off your
              plate. We serve hotels, hostels, corporate offices, and guest
              houses that can't afford downtime — delivering professional fabric
              care, free doorstep pickup, and the kind of consistency that earns
              long-term trust. Every garment. Every pickup. Every delivery — to
              the standard your business deserves. Home laundry? That's next on
              our list.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[var(--primary)] flex items-center justify-center text-white">
                <ArrowRight className="w-5 h-5" />
              </div>

              <div>
                <div className="font-semibold">
                  20,000+ Garments Processed Every Month
                </div>

                <div className="text-sm text-muted-foreground">
                  Trusted by Families, Professionals & Businesses
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Highlight */}
        {/* Premium Service Highlights */}

        <div className="mt-24">
          <div className="relative overflow-hidden rounded-[48px] bg-[var(--ink)] text-[var(--background)] shadow-pop-coral">
            {/* Decorative Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/20 via-transparent to-[var(--coral)]/20" />

            <div className="relative p-10 md:p-16">
              {/* Header */}
              <div className="max-w-3xl">
                <div className="font-mono-cap text-[11px] text-[var(--butter)] mb-4">
                  WHY CUSTOMERS CHOOSE US
                </div>

                <h3 className="font-display text-4xl md:text-6xl leading-[0.95]">
                  Professional care for
                  <br />
                  every fabric, every time.
                </h3>
              </div>

              {/* Stats Grid */}
              <div className="mt-14 grid lg:grid-cols-3 gap-6">
                <div className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
                  <div className="font-display text-6xl text-[var(--butter)]">
                    72h
                  </div>

                  <div className="mt-4 text-xl font-semibold">
                    Fast Turnaround
                  </div>

                  <p className="mt-2 text-sm text-[var(--background)]/70 leading-relaxed">
                    Laundry and dry cleaning services completed quickly without
                    compromising quality.
                  </p>
                </div>

                <div className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
                  <div className="font-display text-6xl text-[var(--butter)]">
                    40+
                  </div>

                  <div className="mt-4 text-xl font-semibold">
                    Service Locations
                  </div>

                  <p className="mt-2 text-sm text-[var(--background)]/70 leading-relaxed">
                    Coming soon. Doorstep pickup and delivery across major
                    cities and growing communities.
                  </p>
                </div>

                <div className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
                  <div className="font-display text-6xl text-[var(--butter)]">
                    99%
                  </div>

                  <div className="mt-4 text-xl font-semibold">
                    Customer Satisfaction
                  </div>

                  <p className="mt-2 text-sm text-[var(--background)]/70 leading-relaxed">
                    Thousands trust Wash-e-Laundry for professional garment care
                    and fabric protection.
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative Circle */}
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full border border-white/10" />
            <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full border border-white/5" />
          </div>
        </div>
      </div>
    </section>
  );
}
