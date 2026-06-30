// src/components/forms/BookingCard.tsx
import React from 'react';
import { Clock, ArrowRight } from 'lucide-react';

function Label({ children }: { children: React.ReactNode }) {
  return <span className="font-mono-cap text-[11px] text-[var(--background)]/60 mb-1.5 ml-1">{children}</span>;
}

function Input({
  label, placeholder, type = "text", className = "",
}: { label: string; placeholder?: string; type?: string; className?: string }) {
  return (
    <label className={`grid ${className}`}>
      <Label>{label}</Label>
      <input
        type={type}
        placeholder={placeholder}
        className="bg-[var(--background)]/10 border border-[var(--background)]/15 rounded-2xl px-4 py-3.5 text-sm placeholder:text-[var(--background)]/40 focus:outline-none focus:border-[var(--butter)] focus:ring-2 focus:ring-[var(--butter)]/30 text-[var(--background)]"
      />
    </label>
  );
}

/** Booking pickup card with inline form for scheduling laundry collection. */
export function BookingCard() {
  return (
    <div id="book" className="relative mt-16 scroll-mt-24">
      <div className="bg-[var(--ink)] text-[var(--background)] rounded-[2rem] p-7 md:p-10 shadow-pop-coral grid lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-4">
          <div className="font-mono-cap text-[11px] text-[var(--coral)] mb-3">Book a pickup</div>
          <h3 className="font-display text-3xl md:text-4xl font-medium leading-tight">
            Tell us when. <br />
            We'll be there <em className="italic text-[var(--butter)]">on time</em>.
          </h3>
          <div className="mt-5 flex items-center gap-2 text-xs text-[var(--background)]/70">
            <Clock className="w-3.5 h-3.5 text-[var(--coral)]" />
            Next slot today: 6 PM – 8 PM
          </div>
        </div>

        <form className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-3" onSubmit={(e) => e.preventDefault()}>
          <Input label="Full name" placeholder="Ananya Sharma" />
          <Input label="Mobile" placeholder="+91 98xxx xxxxx" type="tel" />
          <Input label="Pickup date" type="date" />
          <label className="grid">
            <Label>Service</Label>
            <select className="bg-[var(--background)]/10 border border-[var(--background)]/15 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:border-[var(--butter)] focus:ring-2 focus:ring-[var(--butter)]/30 appearance-none cursor-pointer text-[var(--background)]">
              <option className="text-[var(--ink)]">Wash &amp; Fold</option>
              <option className="text-[var(--ink)]">Dry Cleaning</option>
              <option className="text-[var(--ink)]">Steam Ironing</option>
              <option className="text-[var(--ink)]">Shoe Laundry</option>
              <option className="text-[var(--ink)]">Premium Care</option>
            </select>
          </label>
          <Input label="Pickup address" placeholder="House, street, area, pincode" className="md:col-span-2" />
          <button className="md:col-span-2 mt-2 inline-flex items-center justify-center gap-2 bg-[var(--coral)] text-white py-4 rounded-2xl font-semibold transition-transform hover:-translate-y-0.5">
            Confirm pickup — it's free
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
