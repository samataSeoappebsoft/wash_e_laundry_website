import {
  Camera,
  ArrowRight,
  Sparkles,
  Images,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export function GalleryHero() {
  return (
    <section className="relative overflow-hidden pt-10 md:pt-16 lg:pt-20 pb-16 md:pb-24 px-5">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        <div className="absolute top-20 left-10 w-80 h-80 rounded-full bg-[var(--coral)]/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[var(--butter)]/25 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16 items-center relative z-10">
        {/* LEFT CONTENT */}
        <div className="lg:col-span-7">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--coral)]/10 border border-[var(--coral)]/20 text-[var(--coraldark)] font-mono-cap text-[15px] mb-6 md:mb-8">
            <span className="w-2 h-2 rounded-full bg-[var(--coral)] animate-pulse" />
            Gallery · Behind The Care
          </div>

          {/* Heading */}
          <h1 className="font-display font-semibold text-[40px] sm:text-[52px] md:text-[64px] lg:text-[72px] leading-[1.05] tracking-[-0.03em]">
            A closer look at
            <br />
            <span className="italic text-[var(--coral)]">the care behind</span>
            <br />
            every garment
          </h1>

          {/* Paragraph */}
          <p className="mt-6 md:mt-8 max-w-xl md:max-w-2xl text-[15px] md:text-lg text-muted-foreground leading-7 md:leading-8">
            Explore our laundry facilities, cleaning process, quality control
            systems and the people who ensure every garment receives careful,
            professional treatment from start to finish.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="#gallery-showcase"
              className="group inline-flex items-center justify-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-6 py-4 rounded-full font-semibold shadow-soft hover:-translate-y-1 transition"
            >
              Explore Gallery
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#cta"
              className="inline-flex items-center justify-center gap-2 bg-[var(--card)] border border-[var(--ink)]/10 px-6 py-4 rounded-full font-semibold shadow-soft hover:-translate-y-1 transition"
            >
              Book Pickup
            </a>
          </div>

          {/* Stats */}
          <div className="mt-10 md:mt-12 flex flex-col sm:flex-row gap-6 sm:gap-10">
            <div>
              <div className="font-display text-3xl md:text-4xl text-[var(--primary)]">
                50K+
              </div>
              <div className="text-sm text-muted-foreground">
                Garments Cleaned
              </div>
            </div>

            <div>
              <div className="font-display text-3xl md:text-4xl text-[var(--primary)]">
                10+
              </div>
              <div className="text-sm text-muted-foreground">
                Years Experience
              </div>
            </div>

            <div>
              <div className="font-display text-3xl md:text-4xl text-[var(--primary)]">
                40+
              </div>
              <div className="text-sm text-muted-foreground">
                Service Locations
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT VISUAL (desktop only) */}
        <div className="hidden lg:block lg:col-span-5 relative h-[600px]">
          {/* Main Card */}
          <div className="absolute top-0 left-0 w-72 bg-[var(--card)] rounded-[32px] p-5 shadow-pop rotate-[-4deg]">
            <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-[var(--butter)] via-white to-[var(--coral)]/20 flex items-center justify-center">
              <Camera className="w-16 h-16 text-[var(--coral)]" />
            </div>

            <div className="mt-4">
              <div className="font-mono-cap text-[11px] text-muted-foreground uppercase tracking-[0.12em]">
                Visual Stories
              </div>
              <div className="font-display text-lg md:text-xl mt-1">
                Every Detail Matters
              </div>
            </div>
          </div>

          {/* Gallery Count */}
          <div className="absolute top-6 right-0 bg-[var(--ink)] text-[var(--background)] rounded-3xl p-5 shadow-pop-coral w-52 rotate-3">
            <Images className="w-8 h-8 text-[var(--butter)] mb-3" />
            <div className="font-display text-4xl md:text-5xl">500+</div>
            <div className="text-xs text-[var(--background)]/70 mt-1">
              Gallery Moments
            </div>
          </div>

          {/* Process */}
          <div className="absolute top-56 right-6 w-64 bg-[var(--card)] rounded-3xl p-5 shadow-pop rotate-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[var(--coral)]" />
              <span className="font-display text-lg">Featured Areas</span>
            </div>

            <div className="mt-4 space-y-3">
              {[
                "Laundry Facility",
                "Quality Control",
                "Dry Cleaning",
                "Doorstep Delivery",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[var(--primary)]" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Trust Card */}
          <div className="absolute bottom-8 left-0 w-72 bg-[var(--card)] rounded-3xl p-5 shadow-pop rotate-[-2deg]">
            <div className="flex items-center justify-between">
              <span className="font-mono-cap text-[11px] text-[var(--primary)]">
                Transparency
              </span>
              <ShieldCheck className="w-4 h-4 text-[var(--primary)]" />
            </div>

            <h3 className="font-display text-xl md:text-2xl font-bold mt-3">
              Real Work. Real Results.
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              A behind the scenes look at our cleaning process, people and
              quality standards.
            </p>
          </div>

          {/* Label */}
          <div className="absolute bottom-40 right-0 tape px-3 py-1 font-mono-cap text-[10px] font-bold shadow-soft rotate-6">
            Since 2025
          </div>
        </div>
      </div>
    </section>
  );
}
