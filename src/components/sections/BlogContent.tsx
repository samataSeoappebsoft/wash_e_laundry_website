export function BlogContent() {
  return (
    <article className="py-20 px-5">
      <div className="max-w-3xl mx-auto">
        <div className="font-mono-cap text-[11px] text-[var(--coral)]">
          FABRIC CARE · GUIDE
        </div>

        <h1 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] mt-4">
          How to care for silk clothes at home
        </h1>

        <p className="mt-6 text-muted-foreground text-lg">
          Silk is delicate, luxurious and needs careful handling to maintain its
          natural shine and texture.
        </p>

        <div className="mt-10 space-y-6 text-[16px] leading-relaxed text-foreground/80">
          <p>
            Always wash silk in cold water using a mild detergent. Avoid harsh
            scrubbing as it can damage fibers.
          </p>

          <p>
            Never wring silk garments. Instead, gently press water out using a
            towel.
          </p>

          <p>
            Dry silk in shade only. Direct sunlight can weaken the fabric and
            fade colors.
          </p>

          <p>
            For long term care, professional dry cleaning is recommended once in
            a while.
          </p>
        </div>

        {/* CTA inside blog */}
        <div className="mt-14 p-8 rounded-3xl bg-[var(--ink)] text-[var(--background)] shadow-pop-coral">
          <h3 className="font-display text-2xl">
            Want expert care for your clothes?
          </h3>

          <p className="mt-2 text-[var(--background)]/70">
            Book a pickup and we’ll handle it professionally.
          </p>

          <a
            href="#"
            className="inline-block mt-5 bg-[var(--coral)] text-white px-6 py-3 rounded-full font-semibold"
          >
            Book Pickup
          </a>
        </div>
      </div>
    </article>
  );
}
