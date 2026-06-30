import {
  Calendar,
  WashingMachine,
  ShieldCheck,
  Truck,
  TowelRack,
  SoapDispenserDroplet,
  InspectionPanel,
  ArrowRight,
} from "lucide-react";

export function ServiceProcess() {
  const steps = [
    {
      number: "01",
      icon: Calendar,
      title: "Schedule Pickup",
      description: "We come to you. Scheduled, on time, no reminders needed.",
    },
    {
      number: "02",
      icon: InspectionPanel,
      title: "Sorting & Inspection",
      description:
        "Every item gets a once-over before it goes anywhere near water / Solvent. Fabric type, colour, stains, special labels — nothing gets missed.",
    },
    {
      number: "03",
      icon: TowelRack,
      title: "Pre-Treatment",
      description:
        "Tough stains don't get ignored. They get dealt with — before the main wash, not after.",
    },
    {
      number: "04",
      icon: SoapDispenserDroplet,
      title: "Wash",
      description:
        "The right machine. The right detergent. The right temperature. Every load, every time.",
    },
    {
      number: "05",
      icon: WashingMachine,
      title: " Dry & Press",
      description:
        "Out of the machine and straight into professional hands. Pressed, finished, shelf-ready.",
    },
    {
      number: "06",
      icon: ShieldCheck,
      title: "Quality Check",
      description:
        "We check everything before it's packed. If something's not right, it doesn't leave — simple as that.",
    },
    {
      number: "07",
      icon: Truck,
      title: "Delivery",
      description:
        "Back to you on schedule. Clean, fresh, exactly as expected.",
    },
  ];

  return (
    <section className="relative py-28 px-5 overflow-hidden bg-[var(--surface)]">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-20 w-72 h-72 rounded-full bg-[var(--butter)]/40 blur-3xl" />
        <div className="absolute right-0 bottom-10 w-80 h-80 rounded-full bg-[var(--coral)]/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--coral)]/10 border border-[var(--coral)]/20 text-[var(--coral)] font-mono-cap text-[11px] mb-6">
            Simple Process
          </div>

          <h2 className="font-display text-[clamp(2.8rem,5vw,5rem)] leading-[0.95] tracking-[-0.03em]">
            Laundry service
            <br />
            made effortless.
          </h2>

          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            From pickup to delivery, every step is designed to provide a
            seamless, reliable and premium laundry experience.
          </p>
        </div>

        {/* Timeline */}
        <div className="mt-24 relative">
          {/* Desktop Line */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-px bg-[var(--ink)]/10" />

          <div className="grid lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div key={step.title} className="relative group">
                  {/* Step Number */}
                  <div className="w-16 h-16 rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] flex items-center justify-center font-display text-xl mx-auto shadow-pop relative z-20">
                    {step.number}
                  </div>

                  {/* Card */}
                  <div className="mt-8 bg-[var(--card)] rounded-[32px] p-8 border border-[var(--ink)]/10 shadow-soft hover:-translate-y-2 hover:shadow-pop transition-all duration-300">
                    <div className="w-14 h-14 rounded-2xl bg-[var(--coral)]/10 flex items-center justify-center">
                      <Icon
                        className="w-7 h-7 text-[var(--coral)]"
                        strokeWidth={1.8}
                      />
                    </div>

                    <h3 className="mt-6 font-display text-2xl">{step.title}</h3>

                    <p className="mt-4 text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>

                    {index !== steps.length - 1 && (
                      <div className="mt-6 flex items-center gap-2 text-[var(--primary)] font-medium"></div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Trust Banner */}
        <div className="mt-24">
          <div className="relative overflow-hidden rounded-[48px] bg-[var(--ink)] text-[var(--background)] shadow-pop-coral">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[var(--coral)]/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[var(--butter)]/10 blur-3xl" />

            <div className="relative p-10 md:p-16">
              <div className="text-center max-w-3xl mx-auto">
                <span className="font-mono-cap text-[11px] text-[var(--butter)]">
                  SERVICE ADVANTAGES
                </span>

                <h3 className="mt-5 font-display text-4xl md:text-6xl leading-[0.95]">
                  More than laundry.
                  <br />A complete garment care experience.
                </h3>

                <p className="mt-6 text-[var(--background)]/70 text-lg">
                  Every service is designed around convenience, fabric safety,
                  and premium finishing standards.
                </p>
              </div>

              <div className="mt-14 grid md:grid-cols-3 gap-6">
                <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-sm p-8">
                  <div className="w-14 h-14 rounded-2xl bg-[var(--butter)] text-[var(--ink)] flex items-center justify-center font-display text-2xl">
                    01
                  </div>

                  <h4 className="mt-6 font-display text-2xl">
                    Fabric Expertise
                  </h4>

                  <p className="mt-3 text-[var(--background)]/70 leading-relaxed">
                    Dedicated cleaning methods for cotton, linen, wool, silk,
                    ethnic wear and delicate garments.
                  </p>
                </div>

                <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-sm p-8">
                  <div className="w-14 h-14 rounded-2xl bg-[var(--butter)] text-[var(--ink)] flex items-center justify-center font-display text-2xl">
                    02
                  </div>

                  <h4 className="mt-6 font-display text-2xl">
                    Doorstep Convenience
                  </h4>

                  <p className="mt-3 text-[var(--background)]/70 leading-relaxed">
                    Schedule pickups and deliveries around your routine, without
                    visiting a store.
                  </p>
                </div>

                <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-sm p-8">
                  <div className="w-14 h-14 rounded-2xl bg-[var(--butter)] text-[var(--ink)] flex items-center justify-center font-display text-2xl">
                    03
                  </div>

                  <h4 className="mt-6 font-display text-2xl">
                    Quality Assured
                  </h4>

                  <p className="mt-3 text-[var(--background)]/70 leading-relaxed">
                    Every order passes through inspection and finishing checks
                    before delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
