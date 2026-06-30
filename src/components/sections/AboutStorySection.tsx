// src/components/sections/AboutStorySection.tsx

export function AboutStory() {
  return (
    <section id="story" className=" bg-[var(--background)] p-5">
      <div className="max-w-6xl mx-auto">
        {/* Label */}

        <div className="text-center">
          <span className="font-mono-cap text-[11px] tracking-[0.2em] uppercase text-[var(--coral)]">
            Our Story
          </span>

          <h2 className="mt-5 font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.04em]">
            One Promise. Exceptional Care
            <br />
            The Art of Pristine.
          </h2>
        </div>

        {/* Editorial Intro */}

        <div className="mt-20 max-w-4xl mx-auto">
          <p className="text-xl md:text-2xl leading-relaxed text-[var(--ink)]">
            <span className="float-left font-display text-7xl leading-none mr-4 text-[var(--coral)]">
              W
            </span>
            e Build Wash-e Laundry on one belief: laundry care should be
            convenient, reliable, and consistently exceptional.
          </p>
        </div>

        {/* Story Layout */}

        <div className="mt-28 grid lg:grid-cols-12 gap-12 items-start">
          {/* Year */}

          <div className="lg:col-span-4">
            <div className="sticky top-32">
              <div className="font-display text-[7rem] md:text-[9rem] leading-none text-[var(--coral)]">
                2019
              </div>

              <div className="font-mono-cap uppercase tracking-[0.2em] text-sm text-muted-foreground mt-4">
                Where it began
              </div>
            </div>
          </div>

          {/* Narrative */}

          <div className="lg:col-span-8">
            <div className="space-y-8 text-lg leading-relaxed text-muted-foreground">
              <p>
                Founded in 2019, Wash-E Laundry was built to redefine
                professional fabric care in Kolkata. Our mission was
                straightforward combine modern cleaning technology, consistent
                quality, and genuine service to create a laundry experience
                people could truly depend on.
              </p>
              <br></br>

              <p>
                What began as a neighbourhood laundry quickly earned the trust
                of hotels, corporates, and institutions. Through attention to
                detail and an uncompromising standard of care, we grew without
                ever losing sight of the values that built our reputation.
              </p>
              <br></br>

              <p>
                Today, we serve clients across multiple locations, handling
                everything from everyday garments and office wear to premium
                fabrics, uniforms, and institutional linen each piece treated
                with the same precision and respect.
              </p>

              <p>
                One principle has guided us from the start: make life easier for
                every client we serve, one pristine garment at a time.
              </p>
            </div>
          </div>
        </div>

        {/* Quote */}

        <div className="mt-32">
          <div className="max-w-4xl mx-auto text-center">
            <blockquote className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] italic text-[var(--ink)]">
              "Professional laundry, dry cleaning, and fabric care built on
              quality, reliability, and trust since 2019."
            </blockquote>

            <div className="mt-6 text-sm tracking-[0.15em] uppercase text-muted-foreground">
              Founder, Wash-e Laundry
            </div>
          </div>
        </div>

        {/* Highlight Card */}

        <div className="mt-28">
          <div className="relative">
            <div className="absolute top-12 left-0 right-0 h-px bg-[var(--ink)]/10" />

            <div className="grid md:grid-cols-3 gap-10 relative">
              {[
                {
                  year: "2019",
                  title: "Founded",
                  text: "Started with a single store and a vision to redefine laundry services through quality garment care, customer trust, and professional cleaning standards.",
                },
                {
                  year: "2020",
                  title: "Expansion",
                  text: "We've taken laundry off the to-do lists of thousands — hotels, hostel, businesses, and corporates — with pickup, dry cleaning, and the kind of service that actually shows up ",
                },
                {
                  year: "2025",
                  title: "Today",
                  text: "Trusted by over 10,000 consumers for premium laundry solutions, dry cleaning services, garment care, and commercial laundry support.",
                },
              ].map((item) => (
                <div key={item.year} className="relative">
                  <div className="w-6 h-6 rounded-full bg-[var(--coral)] border-4 border-[var(--background)] mb-8" />

                  <div className="font-display text-5xl text-[var(--primary)]">
                    {item.year}
                  </div>

                  <h4 className="mt-4 font-display text-2xl">{item.title}</h4>

                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
