import {
  Shirt,
  Sparkles,
  Footprints,
  Home,
  Scissors,
  Package,
  ArrowRight,
} from "lucide-react";

export function ServicesGrid() {
  const services = [
    {
      icon: Shirt,
      title: "Wash & Fold",
      desc: "Professional everyday laundry service with expert washing, folding and doorstep delivery.",
      tag: "Most Popular",
    },
    {
      icon: Sparkles,
      title: "Dry Cleaning",
      desc: "Premium dry cleaning for delicate fabrics, formal wear, sarees and designer garments.",
      tag: "Premium Care",
    },
    {
      icon: Scissors,
      title: "Steam Ironing",
      desc: "Crisp wrinkle free finishing that keeps your clothes looking fresh and professional.",
      tag: "Fast Delivery",
    },
    {
      icon: Footprints,
      title: "Shoe Cleaning",
      desc: "Deep cleaning and restoration services for sneakers, sports shoes and luxury footwear.",
      tag: "Specialized",
    },
    {
      icon: Home,
      title: "Curtain Cleaning",
      desc: "Remove dust, stains and odors while protecting delicate home furnishing fabrics.",
      tag: "Home Care",
    },
    // {
    //   icon: Package,
    //   title: "Carpet Cleaning",
    //   desc: "Deep extraction cleaning and sanitization for carpets, rugs and upholstery.",
    //   tag: "Deep Clean",
    // },
  ];

  return (
    <section id="services-grid" className="relative py-28 px-5 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-20 w-72 h-72 rounded-full bg-[var(--coral)]/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-[var(--butter)]/40 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--coral)]/10 border border-[var(--coral)]/20 text-[var(--coral)] font-mono-cap text-[11px] mb-6">
            Our Laundry Services
          </div>

          <h2 className="font-display text-[clamp(2.8rem,5vw,5rem)] leading-[0.95] tracking-[-0.03em]">
            Complete fabric care
            <br />
            for every lifestyle.
          </h2>

          <p className="mt-6 text-lg text-muted-foreground max-2xl mx-auto leading-relaxed">
            From everyday laundry and dry cleaning to shoe care, carpet cleaning
            and curtain maintenance, we provide professional cleaning services
            tailored for modern households.
          </p>
        </div>

        {/* Services */}
        <div className="mt-20 grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`group bg-[var(--card)] rounded-[32px] border border-[var(--ink)]/10 p-8 shadow-soft hover:-translate-y-2 hover:shadow-pop transition-all duration-300 ${
                  index % 2 === 0 ? "tilt-1" : "tilt-2"
                }`}
              >
                {/* Tag */}
                <div className="inline-flex px-3 py-1 rounded-full bg-[var(--butter)] text-[var(--ink)] text-[11px] font-mono-cap mb-6">
                  {item.tag}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-[var(--primary)]/10 flex items-center justify-center">
                  <Icon
                    className="w-8 h-8 text-[var(--primary)]"
                    strokeWidth={1.8}
                  />
                </div>

                {/* Content */}
                <h3 className="mt-6 font-display text-3xl leading-tight">
                  {item.title}
                </h3>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>

                {/* CTA */}
                {/* <div className="mt-8 flex items-center gap-2 text-[var(--primary)] font-semibold">
                  Learn More

                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div> */}
              </div>
            );
          })}
        </div>

        {/* Bottom Highlight */}
      </div>
    </section>
  );
}
