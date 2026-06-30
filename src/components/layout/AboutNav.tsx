// src/components/layout/AboutNav.tsx
import { Link } from "@tanstack/react-router";
import { useState } from "react";

/** About page sticky header with desktop nav, CTA button, and mobile hamburger menu. */
export function AboutNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[var(--background)]/85 backdrop-blur-xl border-b border-[var(--ink)]/10">
      <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between">
        <div className="font-display font-bold text-[22px]">
          Dhulai &amp; Co.
        </div>

        <div className="flex gap-8 text-sm font-medium">
          <Link to="/" className="hover:text-[var(--coral)] transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-[var(--coral)] transition">
            About
          </Link>
          <Link to="/service" className="hover:text-[var(--coral)] transition">
           Service
          </Link>
           <Link to="/How-It-Works" className="hover:text-[var(--coral)] transition">
          How It Works
          </Link>
             <Link to="/Stores" className="hover:text-[var(--coral)] transition">
          Stores
          </Link>
              <Link to="/Gallery" className="hover:text-[var(--coral)] transition">
         Gallery
          </Link>
        </div>

        <button
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
          aria-controls="mobile-nav"
          onClick={() => setIsMenuOpen(prev => !prev)}
        >
          <span className="block w-6 h-0.5 bg-[var(--ink)]" />
          <span className="block w-6 h-0.5 bg-[var(--ink)]" />
          <span className="block w-6 h-0.5 bg-[var(--ink)]" />
        </button>

        <a
          href="#cta"
          className="bg-[var(--ink)] text-[var(--background)] px-5 py-2.5 rounded-full text-sm font-semibold shadow-soft hover:-translate-y-0.5 transition"
        >
          Book Pickup
        </a>
      </div>
      <nav id="mobile-nav" className="md:hidden overflow-hidden border-t border-[var(--ink)]/10" style={{ maxHeight: isMenuOpen ? '500px' : '0', transition: 'max-height 0.3s ease' }}>
        <div className="flex flex-col gap-2 px-5 py-4 text-sm font-medium">
          <Link to="/" className="hover:text-[var(--coral)] transition py-2" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/about" className="hover:text-[var(--coral)] transition py-2" onClick={() => setIsMenuOpen(false)}>About</Link>
          <Link to="/service" className="hover:text-[var(--coral)] transition py-2" onClick={() => setIsMenuOpen(false)}>Service</Link>
          <Link to="/How-It-Works" className="hover:text-[var(--coral)] transition py-2" onClick={() => setIsMenuOpen(false)}>How It Works</Link>
          <Link to="/Stores" className="hover:text-[var(--coral)] transition py-2" onClick={() => setIsMenuOpen(false)}>Stores</Link>
          <Link to="/Gallery" className="hover:text-[var(--coral)] transition py-2" onClick={() => setIsMenuOpen(false)}>Gallery</Link>
        </div>
      </nav>
    </header>
  );
}
