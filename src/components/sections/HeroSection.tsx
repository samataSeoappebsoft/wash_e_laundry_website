// src/components/sections/HeroSection.tsx
import { Calendar, ArrowRight, MessageCircle, Star, Check } from "lucide-react";

/** Homepage hero section with headline, CTAs and visual cards. */
export function Hero() {
  return (
    <section
      className="hero-section
    relative
    pt-10
    md:pt-16
    lg:pt-20
    pb-14
    md:pb-20
    px-5
    lg:px-8"
    >
      <div
        className="max-w-7xl
    mx-auto
    grid
    lg:grid-cols-12
    gap-12
    lg:gap-16
    items-center"
      >
        <div className="lg:col-span-7 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--coral)]/10 border border-[var(--coral)]/30 text-[var(--coraldark)] font-mono-cap text-[15px] mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--coral)] pulse-dot" />
            West Bengal's Trusted Laundry & Commercial Linen Care Partner
          </div>

          <h1
            className="
    font-display
    font-semibold
    tracking-[-0.03em]
    leading-[1.05]
    text-[42px]
    sm:text-[52px]
    md:text-[64px]
    lg:text-[72px]
    xl:text-[84px]
    2xl:text-[92px]
  "
          >
            Washed with{" "}
            <span className="italic text-[var(--coral)]">love.</span>
            <br className="hidden sm:block" />
            <span className="block sm:inline">Delivered with </span>
            <span className="relative inline-block">
              <span className="relative z-10">care.</span>

              <span className="absolute left-0 right-0 bottom-2 h-3 rounded-full bg-[var(--butter)] -z-10" />
            </span>
          </h1>

          <p
            className="
    mt-6
    max-w-lg
    text-[15px]
    sm:text-base
    lg:text-lg
    leading-7
    text-muted-foreground
  "
          >
            Tired of laundry piling up? Wash-E Laundry takes it off your hands
            from hotel linen and hostel bedding to corporate uniforms and
            university wear. We serve hotels, guest houses, hostels, schools,
            and corporates across West Bengal (India) with fast turnarounds,
            rigorous hygiene standards, and pricing built for bulk. Professional
            fabric care, without the hassle.
          </p>

          <div
            className="mt-8
    flex
    flex-col
    sm:flex-row
    gap-3
    sm:items-center"
          >
            <a
              href="#book"
              className="group inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-7 py-4 rounded-full font-semibold transition-transform hover:-translate-y-0.5 shadow-soft"
            >
              <Calendar className="w-4 h-4" />
              Schedule free pickup
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="https://wa.me/9477774315?text=Hi"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-4 rounded-full font-semibold transition-transform hover:-translate-y-0.5 shadow-soft"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          <div
            className="mt-8
    flex
    flex-col
    sm:flex-row
    gap-5
    sm:items-center
    text-sm"
          >
            <div className="flex -space-x-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border-2 border-[var(--background)] shadow-soft"
                  style={{
                    // background:
                    //   i % 2
                    //     ? `oklch(0.72 0.18 ${30 + i * 8})`
                    //     : `oklch(0.42 0.11 ${150 + i * 6})`,

                    background: "oklch(0.42 0.11 155)",
                  }}
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex text-[var(--coral)]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="font-semibold">4.9 / 5</span>
              <span className="text-muted-foreground">
                — 12,400+ households
              </span>
            </div>
          </div>
        </div>

        <div className="hidden lg:block lg:col-span-5 relative h-[600px]">
          <div className="absolute top-2 right-2 w-44 h-44 md:w-52 md:h-52 rounded-full bg-[var(--ink)] text-[var(--background)] flex items-center justify-center text-center p-6 shadow-pop-coral tilt-2 z-20">
            <div>
              <div className="font-display font-bold text-5xl md:text-6xl text-[var(--butter)] leading-none">
                45%
              </div>
              <div className="font-mono-cap text-[11px] mt-2 text-[var(--background)]/80">
                off first order
              </div>
              <div className="text-[11px] text-[var(--background)]/60 mt-1">
                code WASH_E LAUNDRY45%
              </div>
            </div>
          </div>

          <div className="absolute top-0 left-0 w-56 md:w-64 bg-[var(--card)] rounded-3xl p-5 shadow-pop tilt-1 z-10">
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-[var(--butter)] to-[var(--coral)]/40 relative overflow-hidden">
              <div className="absolute inset-6 rounded-full border-[6px] border-[var(--ink)]/90 flex items-center justify-center">
                <div className="absolute inset-3 rounded-full border-[3px] border-dashed border-[var(--ink)]/40 spin-slow" />
                <div className="w-3 h-3 rounded-full bg-[var(--ink)]" />
              </div>
              <div className="absolute top-3 left-3 right-3 flex justify-between">
                <span className="w-2 h-2 rounded-full bg-[var(--ink)]" />
                <span className="w-2 h-2 rounded-full bg-[var(--ink)]" />
              </div>
            </div>
            <div className="mt-4">
              <div className="font-mono-cap text-[11px] text-muted-foreground">
                Eco wash
              </div>
              <div className="font-display text-xl font-bold mt-0.5">
                40°C · 38 min
              </div>
            </div>
          </div>

          <div className="absolute bottom-12 right-6 w-52 md:w-60 bg-[var(--card)] rounded-3xl p-4 shadow-pop tilt-2 z-10">
            <div className="aspect-[5/4] rounded-2xl bg-[var(--primary)] relative overflow-hidden">
              <div className="absolute inset-x-4 bottom-4 space-y-1.5">
                {[0.95, 0.85, 0.75, 0.65].map((w, i) => (
                  <div
                    key={i}
                    className="h-3 rounded-sm"
                    style={{
                      width: `${w * 100}%`,
                      background:
                        i % 2 ? "var(--butter)" : "oklch(0.99 0.01 95)",
                      opacity: 0.85 + i * 0.04,
                    }}
                  />
                ))}
              </div>
              <div className="absolute top-3 right-3 font-mono-cap text-[9px] text-[var(--background)]/80">
                qc · ok
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="font-display text-base font-bold">
                Folded fresh
              </div>
              <Check className="w-4 h-4 text-[var(--primary)]" />
            </div>
          </div>

          <div className="absolute bottom-0 left-4 w-64 md:w-72 bg-[var(--card)] rounded-3xl p-5 shadow-pop -rotate-2 z-30">
            <div className="flex items-center justify-between">
              <span className="font-mono-cap text-[11px] text-[var(--primary)]">
                Live order
              </span>
              <span className="font-mono-cap text-[11px] text-muted-foreground">
                #Wash_e 45%
              </span>
            </div>
            <div className="mt-3 font-display text-2xl font-bold leading-tight">
              Out for delivery
            </div>
            <div className="mt-1 text-sm text-muted-foreground">
              Today, 6:42 PM · Bandra W.
            </div>
            <div className="mt-4 flex items-center gap-1.5">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full ${i <= 3 ? "bg-[var(--primary)]" : "bg-[var(--ink)]/10"}`}
                />
              ))}
            </div>
            <div className="mt-3 flex justify-between text-[11px] font-mono-cap text-muted-foreground">
              <span>picked</span>
              <span>washed</span>
              <span>pressed</span>
              <span>delivery</span>
            </div>
          </div>

          <div className="absolute top-44 left-2 tape px-3 py-1 font-mono-cap text-[11px] font-bold shadow-soft z-30">
            since 2025
          </div>
        </div>
      </div>
    </section>
  );
}
