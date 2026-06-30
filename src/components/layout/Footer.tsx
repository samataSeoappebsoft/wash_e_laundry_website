// src/components/layout/Footer.tsx

import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

/** Site footer with brand info, navigation links, services and help links. */
export function Footer() {
  return (
    <footer className="border-t border-[var(--ink)]/10 bg-[var(--surface)]">
      <div className="max-w-7xl mx-auto px-5 py-16 grid md:grid-cols-12 gap-10">
        {/* Brand */}
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <Logo />
            <div className="font-display font-bold text-2xl">
             Wash-e Laundry
            </div>
          </div>

          <p className="mt-5 text-sm text-muted-foreground max-w-xs leading-relaxed">
            To make The Art of Pristine accessible to all serving homes, businesses, and communities with fabric care that is expert in craft, reliable in delivery, and rooted in genuine service. 

          </p>

          {/* <div className="mt-6 flex items-center gap-2 flex-wrap">
            <span className="font-mono-cap text-[11px] text-muted-foreground">
              Certified by
            </span>

            <span className="text-xs px-2.5 py-1 rounded-full border border-[var(--ink)]/15">
              Hohenstein
            </span>

            <span className="text-xs px-2.5 py-1 rounded-full border border-[var(--ink)]/15">
              Woolmark
            </span>
          </div> */}
        </div>

        {/* Menu */}
        <FooterCol
          title="Menu"
          items={[
            { label: "Home", to: "/" },
            { label: "About Us", to: "/about" },
            { label: "Services", to: "/services" },
            { label: "Pricing", to: "/pricing" },
            { label: "Contact", to: "/contact" },
          ]}
        />

        {/* Services */}
        <FooterCol
          title="Services"
          items={[
            { label: "Wash & Fold", to: "/services" },
            { label: "Dry Cleaning", to: "/services" },
            { label: "Steam Ironing", to: "/services" },
            { label: "Shoe Laundry", to: "/services" },
            { label: "Carpet Cleaning", to: "/services" },
            { label: "Curtain Cleaning", to: "/services" },
          ]}
        />

        {/* Help */}
        <FooterCol
          title="Help"
          items={[
            { label: "FAQs", to: "/#faq" },
            { label: "Contact", to: "/contact" },
            { label: "Privacy Policy", to: "/terms" },
            { label: "Terms & Conditions", to: "/terms" },
          ]}
        />
      </div>

      <div className="border-t border-[var(--ink)]/10">
        <div className="max-w-7xl mx-auto px-5 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>
            © {new Date().getFullYear()} Wash-e Laundry Pvt. Ltd. Made
            in India. 
          </span>

           <span className="font-mono-cap text-[11px]">
          powered by AppebSoft
          </span>

          <span className="font-mono-cap text-[11px]">
            washed with love · since 2025
          </span>
        </div>
      </div>
    </footer>
  );
}

/** Reusable footer column */
interface FooterColProps {
  title: string;
  items: {
    label: string;
    to: string;
  }[];
}

function FooterCol({ title, items }: FooterColProps) {
  return (
    <div className="md:col-span-2">
      <div className="font-mono-cap text-[14px] text-[var(--coral)] mb-4">
        {title}
      </div>

      <ul className="space-y-2.5 text-sm">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              to={item.to}
              className="text-foreground/80 hover:text-[var(--primary)] transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
