// src/components/sections/FaqSection.tsx

const faqs = [
  { q: "How fast is the turnaround?", a: "Standard orders are picked up, cleaned and delivered within 24 hours. Premium care items may take 48–72 hours." },
  { q: "Do you really charge zero for pickup & delivery?", a: "Yes. Pickup and delivery are always free across all cities we serve, with no minimum order." },
  { q: "Are the detergents safe for kids & sensitive skin?", a: "We use Woolmark-approved, Hohenstein-certified, biodegradable detergents that are gentle on skin and fabric." },
  { q: "What if a garment is damaged?", a: "Every piece is QC-checked twice. In the rare event of damage, we offer up to 10× the cleaning charge as protection." },
];

/** Frequently asked questions accordion section. */
export function Faq() {
  return (
    <section id="faq" className="py-24 md:py-32 px-5">
      <div className="max-w-5xl mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <div className="font-mono-cap text-[11px] text-[var(--coral)] mb-4">FAQ</div>
          <h2 className="font-display font-medium text-4xl md:text-5xl leading-[1.02] tracking-[-0.03em]">
            Questions, <em className="italic text-[var(--primary)]">answered</em>.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Still unsure? WhatsApp us — humans reply, not bots.
          </p>
        </div>
        <div className="lg:col-span-8 divide-y divide-[var(--ink)]/10 border-y border-[var(--ink)]/10">
          {faqs.map((f, i) => (
            <details key={i} className="group py-5">
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <span className="font-display text-xl font-bold pr-6">{f.q}</span>
                <span className="w-9 h-9 rounded-full border border-[var(--ink)]/15 flex items-center justify-center shrink-0 group-open:bg-[var(--primary)] group-open:text-[var(--primary-foreground)] group-open:border-[var(--primary)] transition-colors">
                  <span className="text-xl leading-none">+</span>
                </span>
              </summary>
              <p className="mt-3 text-muted-foreground leading-relaxed pr-12">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
