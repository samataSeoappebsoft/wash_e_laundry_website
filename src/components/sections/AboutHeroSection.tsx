// src/components/sections/AboutHeroSection.tsx

import {
  ArrowRight,
  Heart,
  ShieldCheck,
  Sparkles,
  Users,
  CheckCircle2,
  Award,
} from "lucide-react";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden pt-10 md:pt-16 lg:pt-20 pb-16 md:pb-24 px-5">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-[var(--coral)]/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-[var(--butter)]/30 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16 items-center relative z-10">
        {/* CONTENT */}
        <div className="lg:col-span-7">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--coral)]/10 border border-[var(--coral)]/20 text-[var(--coraldark)] font-mono-cap text-[15px] uppercase tracking-[0.12em] mb-6 md:mb-8">
            <span className="w-2 h-2 rounded-full bg-[var(--coraldark)] animate-pulse" />
            Trusted Laundry Experts Since 2019
          </div>

          {/* Heading */}
          <h1 className="font-display font-semibold text-[40px] sm:text-[52px] md:text-[64px] lg:text-[72px] leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
            Exceptional care.
            <br />
            <span className="italic text-[var(--coral)]">trust</span> care &
            <br />
            reliable results
          </h1>

          {/* Paragraph */}
          <p className="mt-6 md:mt-8 max-w-xl md:max-w-2xl text-[15px] md:text-lg text-muted-foreground leading-7 md:leading-8">
            Since 2019, Wash E Laundry has been supporting hotels, restaurants,
            hostels, guest houses and corporates with professional laundry and
            dry cleaning services. Every fabric is treated with care using
            advanced cleaning systems and eco conscious processes, ensuring
            hygiene, softness and reliability every single time.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="/about#story"
              className="group inline-flex items-center justify-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-6 py-4 rounded-full font-semibold shadow-soft hover:-translate-y-1 transition"
            >
              Our Story
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-[var(--ink)]/10 bg-[var(--card)] px-6 py-4 rounded-full font-semibold hover:-translate-y-1 transition shadow-soft"
            >
              Contact Us
            </a>
          </div>

          {/* Stats */}
          <div className="mt-10 md:mt-12 flex flex-col sm:flex-row gap-6 sm:gap-10">
            <div>
              <div className="font-display text-3xl md:text-4xl font-bold text-[var(--primary)]">
                50K+
              </div>
              <div className="text-sm text-muted-foreground">
                Happy Customers Served
              </div>
            </div>

            <div>
              <div className="font-display text-3xl md:text-4xl font-bold text-[var(--primary)]">
                40+
              </div>
              <div className="text-sm text-muted-foreground">
                Service Locations
              </div>
            </div>

            <div>
              <div className="font-display text-3xl md:text-4xl font-bold text-[var(--primary)]">
                5+
              </div>
              <div className="text-sm text-muted-foreground">
                Years of Experience
              </div>
            </div>
          </div>
        </div>

        {/* VISUAL SIDE */}
        <div className="hidden lg:block lg:col-span-5 relative h-[600px]">
          {/* Main Card */}
          <div className="absolute top-0 left-0 w-72 md:w-80 bg-[var(--card)] rounded-[32px] p-6 shadow-pop rotate-[-3deg]">
            <div className="aspect-[4/5] rounded-[24px] bg-gradient-to-br from-[var(--butter)] via-white to-[var(--coral)]/20 flex items-center justify-center">
              <Heart className="w-16 h-16 text-[var(--coral)]" />
            </div>

            <div className="mt-5">
              <div className="font-mono-cap text-[11px] text-muted-foreground uppercase tracking-[0.12em]">
                Our Mission
              </div>
              <div className="font-display text-xl md:text-2xl font-bold mt-1">
                Care Beyond Cleaning
              </div>
            </div>
          </div>

          {/* Trust Card */}
          <div className="absolute top-6 right-0 bg-[var(--ink)] text-[var(--background)] rounded-3xl p-5 shadow-pop-coral w-52 rotate-3">
            <ShieldCheck className="w-8 h-8 text-[var(--butter)] mb-3" />
            <div className="font-display text-3xl font-bold">100%</div>
            <div className="text-xs text-[var(--background)]/70 mt-1">
              Fabric safety focus
            </div>
          </div>

          {/* Values */}
          <div className="absolute top-56 right-6 w-64 bg-[var(--card)] rounded-3xl p-5 shadow-pop rotate-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[var(--coral)]" />
              <span className="font-display text-lg font-bold">
                Core Values
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {[
                "Quality First",
                "Customer Happiness",
                "Eco Friendly Process",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[var(--primary)]" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div className="absolute bottom-6 left-0 w-72 bg-[var(--card)] rounded-3xl p-6 shadow-pop rotate-[-2deg]">
            <div className="flex items-center justify-between">
              <span className="font-mono-cap text-[11px] text-[var(--primary)] uppercase tracking-[0.12em]">
                Our Team
              </span>
              <Users className="w-4 h-4 text-[var(--primary)]" />
            </div>

            <h3 className="font-display text-xl md:text-2xl font-bold mt-3">
              Passionate People
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Experts and fabric specialists delivering reliable laundry care
              with precision and consistency.
            </p>

            <div className="mt-4 flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border-2 border-white bg-[var(--butter)]"
                />
              ))}
            </div>
          </div>

          {/* Award */}
          <div className="absolute bottom-28 right-2 bg-[var(--butter)] text-[var(--ink)] px-4 py-2 rounded-2xl shadow-soft rotate-6">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span className="font-mono-cap text-[10px] uppercase">
                Trusted since 2025
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
