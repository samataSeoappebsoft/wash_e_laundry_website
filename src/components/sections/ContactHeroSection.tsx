import {
  ArrowRight,
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Clock3,
  Headphones,
  CheckCircle2,
} from "lucide-react";

export function ContactHero() {
  return (
    <section className="relative overflow-hidden pt-10 md:pt-16 lg:pt-20 pb-16 md:pb-24 px-5">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        <div className="absolute top-20 left-10 w-80 h-80 rounded-full bg-[var(--coral)]/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[var(--butter)]/25 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16 items-center relative z-10">
        {/* LEFT CONTENT */}
        <div className="lg:col-span-7">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--coral)]/10 border border-[var(--coral)]/20 text-[var(--coraldark)] font-mono-cap text-[15px] uppercase tracking-[0.12em] mb-6 md:mb-8">
            <span className="w-2 h-2 rounded-full bg-[var(--coral)] animate-pulse" />
            Contact
          </div>

          {/* Heading */}
          <h1 className="font-display font-semibold text-[40px] sm:text-[52px] md:text-[64px] lg:text-[72px] leading-[1.05] tracking-[-0.03em]">
            Let’s start a conversation
            <br />
            <span className="italic text-[var(--coral)]">
              that makes life easier
            </span>
          </h1>

          <p className="mt-6 md:mt-8 max-w-xl md:max-w-2xl text-[15px] md:text-lg text-muted-foreground leading-7 md:leading-8">
            Need laundry pickup, dry cleaning support or business assistance?
            Our team responds quickly with simple, reliable communication and
            friendly service.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="#contact-form"
              className="group inline-flex items-center justify-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-6 py-4 rounded-full font-semibold shadow-soft hover:-translate-y-1 transition"
            >
              Send Message
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="tel:+919477774315"
              className="inline-flex items-center justify-center gap-2 bg-[var(--card)] border border-[var(--ink)]/10 px-6 py-4 rounded-full font-semibold shadow-soft hover:-translate-y-1 transition"
            >
              Call Us
            </a>
          </div>

          {/* Stats */}
          <div className="mt-10 md:mt-12 flex flex-col sm:flex-row gap-6 sm:gap-10">
            <div>
              <div className="font-display text-3xl md:text-4xl text-[var(--primary)]">
                24/7
              </div>
              <div className="text-sm text-muted-foreground">
                Customer Support
              </div>
            </div>

            <div>
              <div className="font-display text-3xl md:text-4xl text-[var(--primary)]">
                40+
              </div>
              <div className="text-sm text-muted-foreground">
                Service Locations
              </div>
            </div>

            <div>
              <div className="font-display text-3xl md:text-4xl text-[var(--primary)]">
                50K+
              </div>
              <div className="text-sm text-muted-foreground">
                Happy Customers
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT VISUAL (desktop only) */}
        <div className="hidden lg:block lg:col-span-5 relative h-[600px]">
          {/* Call */}
          <div className="absolute top-0 left-0 w-72 bg-[var(--card)] rounded-[32px] p-5 shadow-pop rotate-[-4deg]">
            <Phone className="w-8 h-8 text-[var(--primary)]" />

            <div className="mt-5">
              <div className="font-mono-cap text-[11px] text-muted-foreground uppercase">
                Call Support
              </div>
              <div className="font-display text-xl md:text-2xl mt-1">
                +91 9477774315
              </div>
            </div>
          </div>

          {/* WhatsApp */}
          <div className="absolute top-6 right-0 w-56 bg-[var(--ink)] text-[var(--background)] rounded-3xl p-5 shadow-pop-coral rotate-3">
            <MessageCircle className="w-8 h-8 text-[var(--butter)]" />
            <div className="font-display text-xl md:text-2xl mt-4">
              WhatsApp
            </div>
            <div className="text-xs text-[var(--background)]/70 mt-2">
              Fastest response channel
            </div>
          </div>

          {/* Hours */}
          <div className="absolute top-56 right-6 w-64 bg-[var(--card)] rounded-3xl p-5 shadow-pop rotate-2">
            <Clock3 className="w-6 h-6 text-[var(--coral)]" />
            <h3 className="font-display text-lg md:text-xl mt-3">
              Working Hours
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Mon to Sun
              <br />
              8:00 AM – 10:00 PM
            </p>
          </div>

          {/* Support */}
          <div className="absolute bottom-6 left-0 w-72 bg-[var(--card)] rounded-3xl p-5 shadow-pop rotate-[-2deg]">
            <div className="flex items-center justify-between">
              <span className="font-mono-cap text-[11px] text-[var(--primary)] uppercase">
                Support Team
              </span>
              <Headphones className="w-4 h-4 text-[var(--primary)]" />
            </div>

            <h3 className="font-display text-xl md:text-2xl mt-3">
              Real People
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Friendly support for pickups, deliveries and service queries.
            </p>
          </div>

          {/* Address */}
          <div className="absolute bottom-28 right-2 bg-[var(--butter)] rounded-2xl px-4 py-3 shadow-soft rotate-6">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span className="font-mono-cap text-[10px]">Kolkata, India</span>
            </div>
          </div>

          {/* Trust */}
          <div className="absolute bottom-0 right-20 bg-[var(--primary)] text-white rounded-2xl px-4 py-3 shadow-soft">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-xs font-semibold">
                Trusted by 50K+ Customers
              </span>
            </div>
          </div>

          {/* Email */}
          <div className="absolute top-72 right-40 bg-[var(--card)] rounded-2xl px-4 py-3 shadow-soft rotate-[-4deg]">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[var(--coral)]" />
              <span className="text-xs font-semibold">
                wash_e_laundry@gmail.com
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
