import { MapPin, Sparkles } from "lucide-react";

export function ServiceAreas() {
  const cities = [
    "Kolkata",
    "Delhi",
    "Mumbai",
    "Bangalore",
    "Hyderabad",
    "Pune",
    "Chennai",
    "Ahmedabad",
    "Jaipur",
    "Lucknow",
    "Surat",
    "Indore",
    "Bhopal",
    "Patna",
    "Nagpur",
    "Chandigarh",
    "Guwahati",
    "Bhubaneswar",
    "Ranchi",
    "Kochi",
  ];

  return (
    <section className="relative py-32 px-5 overflow-hidden">
      {/* Background */}

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-20 w-96 h-96 rounded-full bg-[var(--butter)]/30 blur-3xl" />

        <div className="absolute right-0 bottom-10 w-96 h-96 rounded-full bg-[var(--coral)]/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}

        <div className="max-w-4xl">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--coral)]/10 border border-[var(--coral)]/20 text-[var(--coral)] font-mono-cap text-[11px]">
            <Sparkles className="w-3 h-3" />
            SERVICE COVERAGE
          </span>

          <h2 className="mt-8 font-display text-[clamp(3rem,6vw,6rem)] leading-[0.92] tracking-[-0.04em]">
            Laundry services
            <br />
            delivered across
            <br />
            <span className="italic text-[var(--coral)]">India's fastest</span>
            <br />
            growing cities.
          </h2>

          <p className="mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            With a growing network of cleaning centers, logistics partners and
            professional garment care teams, we make premium laundry services
            accessible to customers across the country.
          </p>
        </div>

        {/* Main Card */}

        <div className="mt-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--butter)]/20 via-transparent to-[var(--coral)]/10 rounded-[40px]" />

          <div className="relative bg-[var(--card)] border border-[var(--ink)]/10 rounded-[40px] p-8 md:p-14 shadow-soft">
            <div className="flex items-center gap-3 mb-10">
              <MapPin className="w-5 h-5 text-[var(--primary)]" />

              <span className="font-mono-cap text-[11px] text-[var(--primary)]">
                ACTIVE SERVICE LOCATIONS
              </span>
            </div>

            <div className="flex flex-wrap gap-4">
              {cities.map((city, index) => (
                <div
                  key={city}
                  className={`
                    px-5 py-3 rounded-full border transition-all duration-300
                    hover:-translate-y-1 hover:shadow-soft
                    ${
                      index % 3 === 0
                        ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                        : index % 3 === 1
                          ? "bg-[var(--butter)] border-[var(--butter)] text-[var(--ink)]"
                          : "bg-white border-[var(--ink)]/10"
                    }
                  `}
                >
                  {city}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Stats */}

        <div className="mt-24 grid lg:grid-cols-3 gap-8">
          <div className="bg-[var(--card)] rounded-[32px] p-8 border border-[var(--ink)]/10 shadow-soft">
            <div className="font-display text-6xl text-[var(--primary)]">
              40+
            </div>

            <h3 className="mt-4 text-xl font-semibold">Cities Covered</h3>

            <p className="mt-3 text-muted-foreground leading-relaxed">
              Expanding every year to bring premium garment care closer to more
              households.
            </p>
          </div>

          <div className="bg-[var(--ink)] text-[var(--background)] rounded-[32px] p-8 shadow-pop-coral">
            <div className="font-display text-6xl text-[var(--butter)]">
              24h
            </div>

            <h3 className="mt-4 text-xl font-semibold">Pickup Scheduling</h3>

            <p className="mt-3 text-[var(--background)]/70 leading-relaxed">
              Flexible pickup windows designed around busy lifestyles.
            </p>
          </div>

          <div className="bg-[var(--card)] rounded-[32px] p-8 border border-[var(--ink)]/10 shadow-soft">
            <div className="font-display text-6xl text-[var(--primary)]">
              50K+
            </div>

            <h3 className="mt-4 text-xl font-semibold">Customers Served</h3>

            <p className="mt-3 text-muted-foreground leading-relaxed">
              Trusted by families, professionals and businesses nationwide.
            </p>
          </div>
        </div>

        {/* Bottom Statement */}

        <div className="mt-24 text-center">
          <div className="inline-flex flex-col items-center">
            <span className="font-mono-cap text-[11px] text-[var(--coral)]">
              GROWING EVERY MONTH
            </span>

            <h3 className="mt-4 font-display text-4xl md:text-5xl leading-tight max-w-4xl">
              Bringing premium laundry experiences
              <br />
              to every doorstep we reach.
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
