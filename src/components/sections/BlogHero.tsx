import {
  ArrowRight,
  BookOpen,
  PenSquare,
  TrendingUp,
  Sparkles,
  Clock,
  Newspaper,
} from "lucide-react";

export function BlogHero() {
  return (
    <section className="relative overflow-hidden pt-10 md:pt-16 lg:pt-20 pb-16 md:pb-24 px-5">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-[var(--butter)]/25 blur-3xl" />
        <div className="absolute bottom-0 right-10 w-80 h-80 rounded-full bg-[var(--coral)]/15 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16 items-center relative z-10">
        {/* CONTENT */}
        <div className="lg:col-span-7">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--coral)]/10 border border-[var(--coral)]/20 text-[var(--coral)] font-mono-cap text-[11px] mb-6 md:mb-8">
            <span className="w-2 h-2 rounded-full bg-[var(--coral)] animate-pulse" />
            Laundry Blog & Resources
          </div>

          {/* Heading */}
          <h1 className="font-display font-semibold text-[40px] sm:text-[52px] md:text-[64px] lg:text-[72px] leading-[1.05] tracking-[-0.03em]">
            Laundry insights,
            <br />
            fabric care &
            <br />
            <span className="italic text-[var(--coral)]">expert guidance</span>
          </h1>

          {/* Paragraph */}
          <p className="mt-6 md:mt-8 max-w-xl md:max-w-2xl text-[15px] md:text-lg text-muted-foreground leading-7 md:leading-8">
            Explore professional laundry tips, fabric care guides, stain removal
            techniques and expert insights used in real daily garment care
            operations.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="#articles"
              className="group inline-flex items-center justify-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-6 py-4 rounded-full font-semibold shadow-soft hover:-translate-y-1 transition"
            >
              Explore Articles
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#categories"
              className="inline-flex items-center justify-center gap-2 bg-[var(--card)] border border-[var(--ink)]/10 px-6 py-4 rounded-full font-semibold shadow-soft hover:-translate-y-1 transition"
            >
              Browse Categories
            </a>
          </div>

          {/* Stats */}
          <div className="mt-10 md:mt-12 flex flex-col sm:flex-row gap-6 sm:gap-10">
            <div>
              <div className="font-display text-3xl md:text-4xl text-[var(--primary)]">
                150+
              </div>
              <div className="text-sm text-muted-foreground">
                Expert Articles
              </div>
            </div>

            <div>
              <div className="font-display text-3xl md:text-4xl text-[var(--primary)]">
                50+
              </div>
              <div className="text-sm text-muted-foreground">Care Guides</div>
            </div>

            <div>
              <div className="font-display text-3xl md:text-4xl text-[var(--primary)]">
                Weekly
              </div>
              <div className="text-sm text-muted-foreground">Fresh Content</div>
            </div>
          </div>
        </div>

        {/* VISUAL SIDE (desktop only) */}
        <div className="hidden lg:block lg:col-span-5 relative h-[600px]">
          {/* Featured */}
          <div className="absolute top-0 left-0 w-72 bg-[var(--card)] rounded-[32px] p-5 shadow-pop rotate-[-3deg]">
            <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-[var(--butter)] to-[var(--coral)]/30 flex items-center justify-center">
              <BookOpen className="w-16 h-16 text-[var(--primary)]" />
            </div>

            <div className="mt-4">
              <div className="font-mono-cap text-[11px] text-muted-foreground uppercase tracking-[0.12em]">
                Featured Guide
              </div>
              <div className="font-display text-lg md:text-xl mt-1">
                Fabric Care Handbook
              </div>
            </div>
          </div>

          {/* Trending */}
          <div className="absolute top-6 right-0 w-52 bg-[var(--ink)] text-[var(--background)] rounded-3xl p-5 shadow-pop-coral rotate-3">
            <TrendingUp className="w-8 h-8 text-[var(--butter)] mb-3" />
            <div className="font-display text-3xl md:text-4xl">12K+</div>
            <div className="text-xs text-[var(--background)]/70 mt-2">
              Monthly Readers
            </div>
          </div>

          {/* Topics */}
          <div className="absolute top-56 right-6 w-64 bg-[var(--card)] rounded-3xl p-5 shadow-pop rotate-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[var(--coral)]" />
              <span className="font-display text-lg">Popular Topics</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Fabric Care",
                "Laundry Tips",
                "Stain Removal",
                "Dry Cleaning",
                "Home Care",
              ].map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded-full bg-[var(--surface-2)] text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Latest */}
          <div className="absolute bottom-8 left-0 w-72 bg-[var(--card)] rounded-3xl p-5 shadow-pop rotate-[-2deg]">
            <div className="flex items-center justify-between">
              <span className="font-mono-cap text-[11px] text-[var(--primary)]">
                Latest Post
              </span>
              <Clock className="w-4 h-4 text-[var(--primary)]" />
            </div>

            <div className="mt-3 font-display text-xl leading-tight">
              Keep white clothes brighter longer
            </div>

            <p className="mt-2 text-sm text-muted-foreground">
              Expert techniques from real fabric care professionals.
            </p>
          </div>

          {/* Badge */}
          <div className="absolute bottom-40 right-0 tape px-3 py-1 font-mono-cap text-[10px] font-bold shadow-soft rotate-6">
            <div className="flex items-center gap-2">
              <Newspaper className="w-3 h-3" />
              Updated Weekly
            </div>
          </div>

          {/* Note */}
          <div className="absolute top-40 left-6 bg-[var(--butter)] px-3 py-1 rounded-2xl shadow-soft rotate-[-6deg]">
            <div className="flex items-center gap-2">
              <PenSquare className="w-3 h-3" />
              <span className="font-mono-cap text-[10px]">Expert Written</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
