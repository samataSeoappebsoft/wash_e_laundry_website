import {
  Phone,
  MessageCircle,
  Mail,
  Briefcase,
  ArrowUpRight,
} from "lucide-react";

export function ContactOptions() {
  const options = [
    {
      icon: MessageCircle,
      title: "WhatsApp Support",
      subtitle: "Fastest Response",
      description:
        "Chat with our support team for bookings, pickup requests and service updates.",
      action: "Start Chat",
      href: "https://wa.me/9477774315?",
      featured: true,
    },
    {
      icon: Phone,
      title: "Call Us",
      subtitle: "Direct Assistance",
      description:
        "Speak directly with our customer support specialists for immediate help.",
      action: "+91 9477774315",
      href: "tel:+919477774315",
    },
    {
      icon: Mail,
      title: "Email Support",
      subtitle: "Detailed Enquiries",
      description:
        "Perfect for service questions, feedback, billing or account assistance.",
      action: "wash_e_laundry@gmail.com",
      href: "mailto:wash_e_laundry@gmail.com",
    },
    {
      icon: Briefcase,
      title: "Business & Franchise",
      subtitle: "Partnership Opportunities",
      description:
        "Interested in franchise opportunities or business collaborations?",
      action: "Business Team",
      href: "https://wa.me/9477774315?",
    },
  ];

  return (
    <section className="py-28 px-5">
      <div className="max-w-7xl mx-auto">
        {/* Header */}

        <div className="text-center max-w-3xl mx-auto">
          <span className="font-mono-cap text-[15px] text-[var(--coraldark)]">
            CONTACT OPTIONS
          </span>

          <h2 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.8rem)] leading-[0.92]">
            Choose the way that
            <br />
            works best for you.
          </h2>

          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Whether you need a quick answer, service support or business
            assistance, our team is available across multiple channels.
          </p>
        </div>

        {/* Cards */}

        <div className="mt-20 grid lg:grid-cols-2 gap-8">
          {options.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.title}
                href={item.href}
                className={`group relative overflow-hidden rounded-[36px] border transition-all duration-500 hover:-translate-y-2 ${
                  item.featured
                    ? "bg-[var(--ink)] text-[var(--background)] border-[var(--ink)] shadow-pop-coral"
                    : "bg-[var(--card)] border-[var(--ink)]/10 shadow-soft"
                }`}
              >
                {/* Background Glow */}

                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                    item.featured
                      ? "bg-gradient-to-br from-[var(--coral)]/10 to-transparent"
                      : "bg-gradient-to-br from-[var(--butter)]/30 to-transparent"
                  }`}
                />

                <div className="relative p-10 md:p-12">
                  {/* Top */}

                  <div className="flex items-start justify-between">
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                        item.featured
                          ? "bg-[var(--butter)] text-[var(--ink)]"
                          : "bg-[var(--butter)] text-[var(--primary)]"
                      }`}
                    >
                      <Icon size={30} strokeWidth={1.8} />
                    </div>

                    <ArrowUpRight
                      className={`w-6 h-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                        item.featured
                          ? "text-[var(--background)]"
                          : "text-[var(--primary)]"
                      }`}
                    />
                  </div>

                  {/* Content */}

                  <div className="mt-10">
                    <div
                      className={`font-mono-cap text-[11px] ${
                        item.featured
                          ? "text-[var(--butter)]"
                          : "text-[var(--coral)]"
                      }`}
                    >
                      {item.subtitle}
                    </div>

                    <h3 className="mt-4 font-display text-4xl leading-[0.95]">
                      {item.title}
                    </h3>

                    <p
                      className={`mt-5 leading-relaxed ${
                        item.featured
                          ? "text-[var(--background)]/70"
                          : "text-muted-foreground"
                      }`}
                    >
                      {item.description}
                    </p>

                    <div
                      className={`mt-8 text-sm font-semibold ${
                        item.featured
                          ? "text-[var(--butter)]"
                          : "text-[var(--primary)]"
                      }`}
                    >
                      {item.action}
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Bottom Banner */}

        <div className="mt-20">
          <div className="bg-[var(--card)] border border-[var(--ink)]/10 rounded-[40px] p-10 md:p-14 shadow-soft">
            <div className="grid md:grid-cols-3 gap-10">
              <div>
                <div className="font-display text-5xl text-[var(--primary)]">
                  24/7
                </div>

                <div className="mt-3 text-muted-foreground">
                  Customer support availability
                </div>
              </div>

              <div>
                <div className="font-display text-5xl text-[var(--primary)]">
                  &lt;5m
                </div>

                <div className="mt-3 text-muted-foreground">
                  Average WhatsApp response
                </div>
              </div>

              <div>
                <div className="font-display text-5xl text-[var(--primary)]">
                  50K+
                </div>

                <div className="mt-3 text-muted-foreground">
                  Customers assisted
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}