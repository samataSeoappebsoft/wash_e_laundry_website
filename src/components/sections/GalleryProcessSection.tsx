import {
  Truck,
  Search,
  Sparkles,
  ShieldCheck,
  Package,
  Home,
} from "lucide-react";

export function GalleryProcess() {
  const steps = [
    {
      icon: Truck,
      title: "Pickup",
      desc: "Convenient doorstep collection from your home or office.",
    },
    {
      icon: Search,
      title: "Inspection",
      desc: "Detailed garment assessment and stain identification.",
    },
    {
      icon: Sparkles,
      title: "Cleaning",
      desc: "Advanced cleaning methods tailored to each fabric.",
    },
    {
      icon: ShieldCheck,
      title: "Quality Check",
      desc: "Multiple inspections ensure premium finishing standards.",
    },
    {
      icon: Package,
      title: "Packaging",
      desc: "Freshly packed garments prepared for safe delivery.",
    },
    {
      icon: Home,
      title: "Delivery",
      desc: "Clean, fresh and perfectly finished garments returned.",
    },
  ];

  return (
    <section className="py-28 px-5 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}

        <div className="text-center max-w-4xl mx-auto">
          <span className="font-mono-cap text-[11px] text-[var(--coral)]">
            OUR PROCESS
          </span>

          <h2 className="mt-4 font-display text-[clamp(2.8rem,5vw,5rem)] leading-[0.92]">
            Every garment follows
            <br />
            a carefully crafted journey.
          </h2>

          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            From pickup to delivery, each step is designed to protect fabrics,
            improve longevity and deliver exceptional cleaning results.
          </p>
        </div>

        {/* Timeline */}

        <div className="mt-20 relative">
          {/* Desktop Line */}

          <div className="hidden lg:block absolute top-20 left-0 right-0 h-px bg-[var(--ink)]/10" />

          <div className="grid lg:grid-cols-6 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="relative"
                >
                  {/* Number */}

                  <div className="absolute -top-3 left-6 z-20">
                    <div className="w-10 h-10 rounded-full bg-[var(--primary)] text-white flex items-center justify-center text-sm font-bold shadow-soft">
                      {index + 1}
                    </div>
                  </div>

                  {/* Card */}

                  <div className="bg-[var(--card)] border border-[var(--ink)]/10 rounded-[30px] p-8 shadow-soft hover:-translate-y-2 transition-all duration-300 h-full">
                    <div className="w-16 h-16 rounded-2xl bg-[var(--butter)] flex items-center justify-center">
                      <Icon
                        className="w-8 h-8 text-[var(--primary)]"
                        strokeWidth={1.8}
                      />
                    </div>

                    <h3 className="mt-6 font-display text-2xl">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Premium Summary Banner */}

        <div className="mt-24">
          <div className="relative overflow-hidden rounded-[40px] bg-[var(--ink)] text-[var(--background)] p-10 md:p-16 shadow-pop-coral">
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary)]/10 via-transparent to-[var(--coral)]/10" />

            <div className="relative grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="font-mono-cap text-[11px] text-[var(--butter)]">
                  PREMIUM CARE PROCESS
                </span>

                <h3 className="mt-4 font-display text-[clamp(2rem,4vw,4rem)] leading-[0.95]">
                  Designed to protect
                  every fabric we handle.
                </h3>
              </div>

              <div>
                <p className="text-[var(--background)]/75 text-lg leading-relaxed">
                  Our combination of expert inspection, advanced machinery,
                  fabric specific cleaning techniques and rigorous quality
                  control ensures every item receives the attention it deserves.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}