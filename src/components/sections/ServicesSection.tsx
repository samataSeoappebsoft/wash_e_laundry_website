// src/components/sections/ServicesSection.tsx
import { Shirt, Sparkles, Flame, Footprints, Sofa, Layers, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Shirt,
    name: "Wash & Fold",
    oldPrice: "₹178 / kg",
    price: "₹98 / kg",
    discount: "45%",
    desc: "Daily wear washed, dried & neatly folded in 24h.",
    tag: "Most loved",
  },
  {
    icon: Sparkles,
    name: "Dry Cleaning",
    oldPrice: "₹498 onwards",
    price: "₹298 onwards",
    discount: "45%",
    desc: "Suits, sarees, silks — restored to occasion-ready.",
  },
  {
    icon: Flame,
    name: "Steam Ironing",
    oldPrice: "₹50 / piece",
    price: "₹30 / piece",
    discount: "45%",
    desc: "Crisp, crease-free finishes, hand-pressed.",
  },
  {
    icon: Footprints,
    name: "Shoe Laundry",
    oldPrice: "₹1098 / pair",
    price: "₹598 / pair",
    discount: "45%",
    desc: "Sneakers & leather, refreshed inside-out.",
  },
  {
    icon: Sofa,
    name: "Carpet & Curtains",
    oldPrice: "₹120 / sq.ft",
    price: "₹70 / sq.ft",
    discount: "45%",
    desc: "Deep-clean for home textiles, picked up free.",
  },
  {
    icon: Layers,
    name: "Premium Care",
    oldPrice: "₹1798 onwards",
    price: "₹998 onwards",
    discount: "45%",
    desc: "Wedding lehengas, bridal wear, heirloom fabrics.",
  },
];

/** Services grid section with pricing cards. */
export function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32 px-5 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="font-mono-cap text-[15px] text-[var(--coraldark)] mb-4">Our menu · 06 services</div>
            <h2 className="font-display font-medium text-4xl md:text-6xl leading-[1.02] tracking-[-0.03em]">
              From everyday hampers to <em className="italic text-[var(--primary)]">heirloom silks</em>.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm">
            Professional laundry, dry cleaning, and garment care services with transparent pricing and free doorstep pickup.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <ServiceCard key={s.name} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Individual service pricing card. */
export function ServiceCard({
  icon: Icon,
  name,
  desc,
  oldPrice,
  price,
  discount,
  tag,
  index,
}: { icon: any; name: string; desc: string; price: string; tag?: string; index: number;oldPrice: string; discount: string; }) {
  const num = String(index + 1).padStart(2, "0");
  const featured = index === 0;
  return (
    <article
      className={`group relative rounded-3xl p-7 transition-all hover:-translate-y-1 ${featured
        ? "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-pop"
        : "bg-[var(--card)] text-foreground border border-[var(--ink)]/10 hover:border-[var(--ink)]/30 shadow-soft"
        }`}
    >
      {tag && (
        <span className="absolute -top-3 left-6 bg-[var(--coral)] text-white text-[11px] font-mono-cap px-2.5 py-1 rounded-full shadow-soft">
          {tag}
        </span>
      )}
      <div className="flex items-start justify-between mb-12">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${featured ? "bg-[var(--butter)] text-[var(--ink)]" : "bg-[var(--primary)]/10 text-[var(--primary)]"
          }`}>
          <Icon className="w-5 h-5" />
        </div>
        <span className={`font-mono-cap text-[11px] ${featured ? "text-[var(--background)]/60" : "text-muted-foreground/70"}`}>
          {num}
        </span>
      </div>
      <h3 className="font-display text-2xl font-bold mb-1">{name}</h3>

      <div className="flex items-center justify-between mb-5">
        <div>
          <div
            className={`text-sm line-through ${featured
                ? "text-[var(--background)]/60"
                : "text-muted-foreground"
              }`}
          >
            {oldPrice}
          </div>

          <div
            className={`font-display text-2xl font-bold ${featured
                ? "text-[var(--butter)]"
                : "text-[var(--coral)]"
              }`}
          >
            {price}
          </div>
        </div>

        <div
          className={`
      w-16 h-16 rounded-full
      flex flex-col items-center justify-center
      shadow-lg font-bold
      ${featured
              ? "bg-[var(--butter)] text-[var(--ink)]"
              : "bg-[var(--coral)] text-white"
            }
    `}
        >
          <span className="text-lg">{discount}</span>
          <span className="text-[9px] uppercase">OFF</span>
        </div>
      </div>

      <p
        className={`text-sm leading-relaxed mb-6 ${featured ? "text-[var(--background)]/75" : "text-muted-foreground"
          }`}
      >
        {desc}
      </p>
      <div className={`inline-flex items-center gap-2 font-mono-cap text-[11px] ${featured ? "text-[var(--butter)]" : "text-[var(--primary)]"}`}>
        Schedule now
        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </article>
  );
}
