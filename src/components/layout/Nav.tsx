import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { MapPin, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

export function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const pathname = useRouterState({
    select: (state) => state.location.pathname.replace(/\/+$/, "") || "/",
  });

  const isActive = (path: string) => {
    const normalizedPath = path.replace(/\/+$/, "") || "/";

    if (normalizedPath === "/") return pathname === "/";

    return (
      pathname === normalizedPath || pathname.startsWith(`${normalizedPath}/`)
    );
  };

  const navLinkClass = (path: string) =>
    `relative transition-all duration-300 hover:text-[var(--coral)] ${
      isActive(path)
        ? "text-[var(--coral)] font-bold after:absolute after:left-0 after:-bottom-2 after:w-full after:h-[2px] after:bg-[var(--coral)]"
        : ""
    }`;

  const mobileNavLinkClass = (path: string) =>
    `block py-2 transition-all duration-300 ${
      isActive(path)
        ? "text-[var(--coral)] font-bold"
        : "hover:text-[var(--coral)]"
    }`;

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed top-9 left-0 right-0 z-[998] bg-[var(--background)]/90 backdrop-blur-xl border-b border-[var(--ink)]/10">
      <div className="max-w-7xl mx-auto px-4 md:px-5 h-16 md:h-20 flex items-center justify-between">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3" onClick={closeMenu}>
          <Logo />

          <div className="leading-none">
            <div className="font-display font-bold text-[18px] md:text-[20px] lg:text-[22px] tracking-tight">
              Wash-e Laundry
            </div>

            <div className="font-mono-cap text-[8px] md:text-[8.5px] lg:text-[9px] text-muted-foreground mt-1">
              Art of Pristine Garment Care
            </div>
          </div>
        </Link>

        {/* DESKTOP NAV (≥1024px ONLY) */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
          <Link to="/" className={navLinkClass("/")}>
            Home
          </Link>
          <Link to="/about" className={navLinkClass("/about")}>
            About
          </Link>
          <Link to="/services" className={navLinkClass("/services")}>
            Services
          </Link>
          <Link to="/blog" className={navLinkClass("/blog")}>
            Blogs
          </Link>
          <Link to="/gallery" className={navLinkClass("/gallery")}>
            Gallery
          </Link>
          <Link to="/contact" className={navLinkClass("/contact")}>
            Contact Us
          </Link>
        </nav>

        {/* CTA (≥1024px ONLY) */}
        <div className="hidden lg:flex items-center gap-2">
          <a
            href="#stores"
            className="inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-full border border-[var(--ink)]/15 hover:border-[var(--ink)]/40 transition-colors"
          >
            <MapPin className="w-4 h-4" />
            Find a Store
          </a>

          <a
            href="#book"
            className="group inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--background)] px-5 py-2.5 rounded-full text-sm font-semibold transition-transform hover:-translate-y-0.5"
          >
            Schedule Pickup
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
          </a>
        </div>

        {/* HAMBURGER (<1024px ONLY) */}
        <button
          className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
          onClick={() => setIsMenuOpen((p) => !p)}
          aria-label="Toggle navigation"
        >
          <span
            className={`w-6 h-0.5 bg-[var(--ink)] transition-transform ${isMenuOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`w-6 h-0.5 bg-[var(--ink)] transition-opacity ${isMenuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`w-6 h-0.5 bg-[var(--ink)] transition-transform ${isMenuOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* MOBILE + TABLET MENU (<1024px) */}
      <div
        className={`lg:hidden overflow-hidden border-t border-[var(--ink)]/10 bg-[var(--background)] transition-all duration-300 ${isMenuOpen ? "max-h-[500px]" : "max-h-0"}`}
      >
        <nav className="px-5 py-4">
          <div className="flex flex-col gap-2 text-sm font-medium">
            <Link
              to="/"
              className={mobileNavLinkClass("/")}
              onClick={closeMenu}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={mobileNavLinkClass("/about")}
              onClick={closeMenu}
            >
              About
            </Link>
            <Link
              to="/services"
              className={mobileNavLinkClass("/services")}
              onClick={closeMenu}
            >
              Services
            </Link>
            <Link
              to="/blog"
              className={mobileNavLinkClass("/blog")}
              onClick={closeMenu}
            >
              Blogs
            </Link>
            <Link
              to="/gallery"
              className={mobileNavLinkClass("/gallery")}
              onClick={closeMenu}
            >
              Gallery
            </Link>
            <Link
              to="/contact"
              className={mobileNavLinkClass("/contact")}
              onClick={closeMenu}
            >
              Contact Us
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
