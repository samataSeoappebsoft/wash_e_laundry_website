// src/components/sections/ProcessSection.tsx
import { ArrowRight } from "lucide-react";
import { BookingCard } from '../forms/BookingCard';

const steps = [
  { n: "01", title: "Schedule a pickup", desc: "We come to you. Scheduled, on time, no reminders needed." },
  { n: "02", title: "Sorting & Inspection", desc: " Every item gets a once-over before it goes anywhere near water / Solvent. Fabric type, colour, stains, special labels — nothing gets missed." },
  { n: "03", title: "Pre-Treatment", desc: " Tough stains don't get ignored. They get dealt with — before the main wash, not after." },
  { n: "04", title: "Wash", desc: "The right machine. The right detergent. The right temperature. Every load, every time." },
  { n: "05", title: "Dry & Press", desc: "Out of the machine and straight into professional hands. Pressed, finished, shelf-ready." },
  { n: "06", title: "Quality Check", desc: "We check everything before it's packed. If something's not right, it doesn't leave — simple as that." },
  { n: "07", title: "Delivery", desc: "Back to you on schedule. Clean, fresh, exactly as expected." }
];

/** Four-step process section with booking card. */
export function Process() {
  return (
    <section id="process" className="relative py-24 md:py-32 px-5 bg-[var(--surface-2)]/60 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="font-mono-cap text-[15px] text-[var(--coraldark)] mb-4">How it works</div>
          <h2 className="font-display font-medium text-4xl md:text-6xl leading-[1.02] tracking-[-0.03em]">
            From dirty to pristine <em className="italic text-[var(--primary)]">in 7 steps 
</em>.
          </h2>
        </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="relative bg-[var(--card)] rounded-3xl p-7 border border-[var(--ink)]/10 shadow-soft hover:-translate-y-1 transition-transform"
            >
              <div className="flex items-baseline justify-between mb-8">
                <span className="font-display text-6xl font-bold text-[var(--primary)]/15 leading-none">{s.n}</span>
                {i < 6 && <ArrowRight className="w-5 h-5 text-[var(--coral)] hidden md:block" />}
              </div>
              <h3 className="font-display text-2xl font-bold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <BookingCard />
      </div>
    </section>
  );
}
