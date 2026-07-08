import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  ArrowRight,
  Instagram,
  Facebook,
  Linkedin,
} from "lucide-react";

import GoogleMap from "../sections/GoogleMap";

export function ContactForm() {
  return (
   <section id="contact-form" className="relative py-32 overflow-hidden">
      {/* Background Decorations */}

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-40 w-96 h-96 rounded-full bg-[var(--butter)]/30 blur-3xl" />

        <div className="absolute right-0 bottom-20 w-96 h-96 rounded-full bg-[var(--coral)]/10 blur-3xl" />
      </div>

     <div className="max-w-7xl mx-auto px-5 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Side */}

          <div className="lg:col-span-7">
            <span className="font-mono-cap text-[15px] text-[var(--coraldark)]">
              SEND A MESSAGE
            </span>

            <h2 className="mt-4 font-display text-[clamp(2.8rem,5vw,5rem)] leading-[0.92]">
              Tell us how we can help you.
            </h2>

            <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Whether you need laundry pickup, dry cleaning support, franchise
              information or a custom solution, our team is ready to assist.
            </p>

            {/* Form */}

            <form className="mt-12">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full h-14 rounded-2xl border border-[var(--ink)]/10 bg-[var(--card)] px-5 outline-none focus:border-[var(--primary)] transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Phone Number
                  </label>

                  <input
                    type="text"
                    placeholder="Enter phone number"
                    className="w-full h-14 rounded-2xl border border-[var(--ink)]/10 bg-[var(--card)] px-5 outline-none focus:border-[var(--primary)] transition"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full h-14 rounded-2xl border border-[var(--ink)]/10 bg-[var(--card)] px-5 outline-none focus:border-[var(--primary)] transition"
                />
              </div>

              <div className="mt-5">
                <label className="block text-sm font-medium mb-2">
                  Service Type
                </label>

                <select className="w-full h-14 rounded-2xl border border-[var(--ink)]/10 bg-[var(--card)] px-5 outline-none focus:border-[var(--primary)] transition">
                  <option>Wash & Fold</option>
                  <option>Dry Cleaning</option>
                  <option>Steam Ironing</option>
                  <option>Shoe Cleaning</option>
                  <option>Curtain Cleaning</option>
                  <option>Business Enquiry</option>
                  <option>Franchise Enquiry</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="mt-5">
                <label className="block text-sm font-medium mb-2">
                  Message
                </label>

                <textarea
                  rows={6}
                  placeholder="Tell us about your requirements..."
                  className="w-full rounded-3xl border border-[var(--ink)]/10 bg-[var(--card)] px-5 py-4 outline-none resize-none focus:border-[var(--primary)] transition"
                />
              </div>

              <button
                type="submit"
                className="group mt-6 inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-8 py-4 rounded-full font-semibold shadow-soft hover:-translate-y-1 transition"
              >
                Send Message
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

          {/* Right Side */}

          <div className="lg:col-span-5 space-y-6">
            {/* Contact Card */}

            <div className="bg-[var(--card)] rounded-[32px] border border-[var(--ink)]/10 p-8 shadow-soft">
              <span className="font-mono-cap text-[11px] text-[var(--coral)]">
                CONTACT DETAILS
              </span>

              <div className="mt-6 space-y-5">
                <div className="flex gap-4">
                  <Phone className="w-5 h-5 shrink-0 text-[var(--primary)] mt-1" />

                  <div>
                    <div className="font-semibold">+91 9477774315</div>

                    <div className="text-sm text-muted-foreground">
                      Customer Support
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Mail className="w-5 h-5 shrink-0 text-[var(--primary)] mt-1" />

                  <div>
                    <div className="font-semibold">
                      wash_e_laundry@gmail.com
                    </div>

                    <div className="text-sm text-muted-foreground">
                      General Enquiries
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <MapPin className="w-5 h-5 shrink-0 text-[var(--primary)] mt-1" />

                  <div>
                    <div className="font-semibold">Head Office</div>

                    <div className="text-sm text-muted-foreground">
                      475, SODEPUR ROAD, BOARD GHAR, TALANDA NEW BARRAKPORE -
                      700110 NORTH 24 PARGANA, INDIA
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours */}

            <div className="bg-[var(--ink)] text-[var(--background)] rounded-[32px] p-8 shadow-pop-coral">
              <Clock3 className="w-8 h-8 text-[var(--butter)]" />

              <h3 className="mt-5 font-display text-3xl">Working Hours</h3>

              <div className="mt-5 space-y-3 text-[var(--background)]/75">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>08:00 AM - 6:00 P.M</span>
                </div>

                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>09:00 AM - 4:00 P.M</span>
                </div>

                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>10:00 AM - 4:00 P.M</span>
                </div>
              </div>
            </div>

            {/* Social */}

            <div className="bg-[var(--card)] rounded-[32px] border border-[var(--ink)]/10 p-8 shadow-soft">
              <span className="font-mono-cap text-[11px] text-[var(--coral)]">
                FOLLOW US
              </span>

              <div className="flex gap-4 mt-6">
                <a
                  href="#"
                  className="w-14 h-14 rounded-2xl bg-[var(--surface-2)] flex items-center justify-center hover:bg-[var(--butter)] transition"
                >
                  <Instagram />
                </a>

                <a
                  href="#"
                  className="w-14 h-14 rounded-2xl bg-[var(--surface-2)] flex items-center justify-center hover:bg-[var(--butter)] transition"
                >
                  <Facebook />
                </a>

                <a
                  href="#"
                  className="w-14 h-14 rounded-2xl bg-[var(--surface-2)] flex items-center justify-center hover:bg-[var(--butter)] transition"
                >
                  <Linkedin />
                </a>
              </div>
            </div>

            {/* Map Placeholder */}
{/* <section className="relative left-1/2 right-1/2 w-screen -translate-x-1/2">
  <div className="relative h-[500px] overflow-hidden">
    <GoogleMap />

    <div className="absolute inset-0 bg-black/20 pointer-events-none" />

    <div className="absolute bottom-6 left-6 z-10 bg-white rounded-full px-5 py-3 font-semibold">
      Visit Our Office
    </div>
  </div> */}

          </div>
      </div>
    </div>

    {/* Full Width Google Map */}
<div className="relative mt-20 px-5">
  <div className="relative h-[600px] overflow-hidden rounded-[32px]">
    <GoogleMap />

    <div className="absolute inset-0 bg-black/20 pointer-events-none" />

    <div className="absolute bottom-8 left-8 z-10 bg-white rounded-full px-6 py-3 shadow-lg">
      Visit Our Office
    </div>
  </div>
</div>
  </section>
  );
}
