// src/pages/TermsConditions.tsx

import {
  Package,
  Truck,
  Shirt,
  Clock,
  CreditCard,
  Shield,
  Building2,
  AlertTriangle,
  Ban,
  Scale,
  FileText,
  ArrowRight,
} from "lucide-react";

const terms = [
  {
    icon: Package,
    title: "Services Offered",
    content:
      "Laundry, dry cleaning, steam ironing, shoe cleaning, carpet cleaning, curtain cleaning, and doorstep pickup & delivery services. Wash-E Laundry reserves the right to decline items deemed unsafe, excessively soiled, or beyond practical treatment.",
  },
  {
    icon: Truck,
    title: "Pickup & Delivery",
    content:
      "Pickup and delivery timelines are estimates only. Failed pickups due to customer unavailability may attract rescheduling charges. Customers must inspect all items upon delivery and report discrepancies within 24 hours.",
  },
  {
    icon: Shirt,
    title: "Garment Liability",
    content:
      "Wash-E Laundry is not liable for pre existing defects, shrinkage, colour bleeding, missing care labels, fabric weakness, or undeclared embellishments. Liability is limited to ten times the service charge or fair market value, whichever is lower.",
  },
  {
    icon: Clock,
    title: "Uncollected Items",
    content:
      "Items uncollected after 15 days may incur storage charges of ₹50 per item per day. Items remaining beyond 30 days may be donated, recycled, or disposed of without further notice.",
  },
  {
    icon: CreditCard,
    title: "Pricing & Payment",
    content:
      "Charges are based on the current rate card or applicable service agreement. Overdue balances may attract interest charges and service suspension.",
  },
  {
    icon: Shield,
    title: "Confidentiality & Intellectual Property",
    content:
      "Customer information is handled confidentially. All Wash-E Laundry branding, systems, methodologies, and intellectual property remain the exclusive property of the company.",
  },
  {
    icon: Building2,
    title: "Business & Institutional Clients",
    content:
      "Hotels, hostels, guest houses, healthcare facilities, and corporate clients are additionally governed by their respective service agreements and SLA commitments.",
  },
  {
    icon: AlertTriangle,
    title: "Force Majeure",
    content:
      "Wash-E Laundry shall not be liable for delays caused by events beyond reasonable control including natural disasters, power failures, government restrictions, transportation issues, or public emergencies.",
  },
  {
    icon: Ban,
    title: "Termination",
    content:
      "Either party may terminate an agreement with written notice. Wash-E Laundry may immediately terminate services in cases of non payment, fraud, abuse, or breach of contract.",
  },
  {
    icon: Scale,
    title: "Disputes & Governing Law",
    content:
      "Disputes shall first be addressed through good faith negotiation and mediation. All legal proceedings are subject to the exclusive jurisdiction of the courts of Kolkata, West Bengal, India.",
  },
  {
    icon: FileText,
    title: "General Provisions",
    content:
      "These Terms & Conditions constitute the complete agreement between parties. Wash-E Laundry reserves the right to amend these terms with notice. Continued use of services constitutes acceptance of updated terms.",
  },
];

export default function TermsConditions() {
  return (
    <main className="relative py-24 md:py-32 px-5">
      <div className="max-w-7xl mx-auto">

        {/* Hero */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--coral)]/10 border border-[var(--coral)]/20 text-[var(--coral)] text-xs font-mono-cap mb-6">
            Legal Information
          </div>

          <h1 className="font-display font-medium text-[clamp(3rem,7vw,6rem)] leading-[0.95] tracking-[-0.03em]">
            Terms &
            <span className="text-[var(--coral)]"> Conditions</span>
          </h1>

          <p className="mt-6 text-lg text-muted-foreground  ">
            By placing an order with Wash-E Laundry, you acknowledge and agree
            to the following terms governing our services, liability, payments,
            deliveries, and customer responsibilities.
          </p>

          <div className="mt-6 font-mono-cap text-xs text-[var(--coral)]">
            Effective Date • January 2026
          </div>
        </div>

        {/* Terms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {terms.map((item, index) => {
            const Icon = item.icon;
            const num = String(index + 1).padStart(2, "0");

            return (
              <article
                key={item.title}
                className="group relative rounded-3xl p-8 bg-[var(--card)] border border-[var(--ink)]/10 hover:border-[var(--coral)]/30 shadow-soft hover:-translate-y-1 transition-all text-center"
              >
                <div className="flex flex-col items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>

                  <span className="font-display text-6xl font-bold text-[var(--primary)]/10 leading-none">
                    {num}
                  </span>
                </div>

                <h2 className="font-display text-2xl font-bold mb-4">
                  {item.title}
                </h2>

                <p className="text-muted-foreground leading-relaxed">
                  {item.content}
                </p>
              </article>
            );
          })}
        </div>

        {/* Acceptance Notice */}
        <div className="mt-10 rounded-3xl p-8 border border-[var(--coral)]/20 bg-[var(--coral)]/5 text-center">
          <h3 className="font-display text-2xl font-bold mb-3">
            Acceptance of Terms
          </h3>

          <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Submission of an order constitutes acceptance of these Terms &
            Conditions. If you disagree with any provision, such disagreement
            must be communicated in writing before order confirmation and
            service commencement.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-[36px] bg-[var(--primary)] p-10 md:p-14 text-center text-[var(--primary-foreground)]">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Need Further Clarification?
          </h2>

          <p className="mt-6 mx-auto opacity-90 ">
            Contact our team regarding service policies, business agreements,
            franchise opportunities, customer claims, or legal enquiries.
          </p>

          <a
            href="/contact"
            className="group inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold transition-all hover:-translate-y-1"
          >
            Contact Wash-E Laundry

            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </main>
  );
}