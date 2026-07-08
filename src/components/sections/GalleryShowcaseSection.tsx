import {
  Camera,
  Sparkles,
  Shirt,
  ShieldCheck,
  Truck,
  ScanSearch,
} from "lucide-react";

export function GalleryShowcase() {
  const items = [
    {
      title: "Laundry Facility",
      icon: Camera,
      desc: "State of the art washing systems engineered for hygiene, consistency and premium garment care.",
    },
    {
      title: "Quality Inspection",
      icon: ScanSearch,
      desc: "Every garment is individually inspected to ensure flawless cleaning before it reaches you.",
    },
    {
      title: "Premium Dry Cleaning",
      icon: Sparkles,
      desc: "Advanced dry cleaning techniques designed to protect delicate fabrics and remove stubborn stains.",
    },
    {
      title: "Fabric Care",
      icon: Shirt,
      desc: "Every fabric receives specialized treatment based on its texture, color and care requirements.",
    },
    {
      title: "Safe Packaging",
      icon: ShieldCheck,
      desc: "Freshly cleaned garments are neatly folded, carefully packed and protected during transit.",
    },
    {
      title: "Doorstep Delivery",
      icon: Truck,
      desc: "Reliable pickup and delivery service ensuring your garments arrive fresh, clean and on schedule.",
    },
  ];

  return (
    <section id="gallery-showcase" className="py-28 px-5 bg-[var(--surface)]">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">
          <span className="font-mono-cap text-[15px] text-[var(--coraldark)]">
            VISUAL SHOWCASE
          </span>

          <h2 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95]">
            Inside our world of premium garment care.
          </h2>

          <p className="mt-6 text-muted-foreground text-lg">
            Discover the people, processes and technology that help us deliver
            exceptional laundry and dry cleaning experiences every day.
          </p>
        </div>

        {/* Masonry Style Grid */}

        <div className="mt-20 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-[32px] border border-[var(--ink)]/10 bg-white/80 backdrop-blur-xl p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--coral)]/20 hover:shadow-[0_30px_80px_rgba(0,0,0,0.08)]"
              >
                {/* Glow */}
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[var(--coral)]/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Number */}
                <span className="absolute top-8 right-8 text-6xl font-display font-bold text-[var(--ink)]/5">
                  {String(items.indexOf(item) + 1).padStart(2, "0")}
                </span>

                {/* Icon */}
                <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[var(--butter)] to-white shadow-lg">
                  <Icon
                    className="h-9 w-9 text-[var(--primary)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                    strokeWidth={1.8}
                  />
                </div>

                {/* Content */}
                <div className="relative mt-8">
                  <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-muted-foreground">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom Line */}
                <div className="mt-8 h-px w-full bg-gradient-to-r from-[var(--coral)] via-[var(--butter)] to-transparent opacity-50" />

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xs font-mono-cap uppercase tracking-[0.2em] text-[var(--coral)]">
                    Premium Care
                  </span>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface)] transition-all duration-300 group-hover:bg-[var(--primary)] group-hover:text-white">
                    →
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
