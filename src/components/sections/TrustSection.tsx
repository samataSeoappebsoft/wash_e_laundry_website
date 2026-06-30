// src/components/sections/TrustSection.tsx
import { ShieldCheck, Leaf, Truck, Clock } from "lucide-react";

const trust = [
  { icon: ShieldCheck, label: "Fabric Protection", desc: "Professional cleaning that preserves color, texture, and garment lifespan." },
  { icon: Leaf, label: "Eco-Friendly Laundry Care", desc: "Sustainable, skin safe detergents for cleaner clothes and a cleaner planet." },
  { icon: Truck, label: "Free Pickup & Delivery", desc: "Convenient doorstep laundry service with no hidden delivery charges (Wash-e card Holder)." },
  { icon: Clock, label: "48 Hour Turnaround", desc: "Fast, reliable laundry and dry cleaning delivered right on time." },
];

/** Trust band showing certifications and guarantees. */
export function Trust() {
  return (
    <section className="py-16 md:py-20 px-5">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {trust.map((t) => (
          <div key={t.label} className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[var(--primary)]/10 border border-[var(--primary)]/20 flex items-center justify-center text-[var(--primary)] shrink-0">
              <t.icon className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-base">{t.label}</div>
              <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{t.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
