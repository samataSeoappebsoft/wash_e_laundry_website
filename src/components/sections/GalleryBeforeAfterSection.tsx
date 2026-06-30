export function GalleryBeforeAfter() {
  const items = [
    {
      title: "Wash & Fold",
      before: "/images/gallery/Wash_Before1.png",
      after: "/images/gallery/Wash_After1.png",
      description:
        "Professional washing, drying and expert folding that keeps your everyday garments fresh, clean and ready to wear.",
      feature1: "Fresh Finish",
      feature2: "Perfect Fold",
    },
    {
      title: "Dry Cleaning",
      before: "/images/gallery/Wash_Before2.png",
      after: "/images/gallery/Wash_After2.png",
      description:
        "Premium dry cleaning for delicate fabrics, formal wear and designer garments using fabric safe cleaning techniques.",
      feature1: "Stain Removal",
      feature2: "Fabric Safe",
    },
    {
      title: "Steam Ironing",
      before: "/images/gallery/Wash_Before3.png",
      after: "/images/gallery/Wash_After3.png",
      description:
        "Precision steam ironing removes wrinkles while preserving fabric quality for a crisp and professional appearance.",
      feature1: "Wrinkle Free",
      feature2: "Steam Press",
    },
    {
      title: "Shoe Laundry",
      before: "/images/gallery/Wash_Before4.png",
      after: "/images/gallery/Wash_After4.png",
      description:
        "Deep cleaning and restoration for sneakers and everyday footwear using specialized cleaning products and techniques.",
      feature1: "Deep Clean",
      feature2: "Odor Removal",
    },
    {
      title: "Curtain Cleaning",
      before: "/images/gallery/Wash_Before5.png",
      after: "/images/gallery/Wash_After5.png",
      description:
        "Professional curtain cleaning removes dust, stains and allergens while protecting fabric texture and color.",
      feature1: "Dust Free",
      feature2: "Color Care",
    },
  ];

  return (
    <section className="py-28 px-5 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">
          <span className="font-mono-cap text-[11px] text-[var(--coral)]">
            BEFORE & AFTER
          </span>

          <h2 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95]">
            Visible transformations.
            <br />
            Real results.
          </h2>

          <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
            {items.description}
          </p>
        </div>

        {/* Cards */}

        <div className="mt-20 space-y-12">
          {items.map((item, index) => (
            <div
              key={item.title}
              className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
            >
              {/* Images */}

              <div className="grid grid-cols-2 gap-4">
                <div className="relative overflow-hidden rounded-[32px] shadow-soft">
                  <img
                    src={item.before}
                    alt={`${item.title} Before`}
                    className="w-full h-[420px] object-cover"
                  />

                  <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-full text-xs font-semibold">
                    Before
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-[32px] shadow-soft">
                  <img
                    src={item.after}
                    alt={`${item.title} After`}
                    className="w-full h-[420px] object-cover"
                  />

                  <div className="absolute top-4 left-4 bg-[var(--primary)] text-white px-4 py-2 rounded-full text-xs font-semibold">
                    After
                  </div>
                </div>
              </div>

              {/* Content */}

              <div>
                <span className="font-mono-cap text-[11px] text-[var(--coral)]">
                  TRANSFORMATION
                </span>

                <h3 className="mt-4 font-display text-5xl leading-[0.95]">
                  {item.title}
                </h3>

                <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
                  Our expert cleaning specialists use advanced cleaning methods,
                  fabric safe treatments and detailed quality inspections to
                  deliver outstanding results every time.
                </p>

                <div className="mt-8 flex gap-4">
                  <div className="bg-[var(--card)] border border-[var(--ink)]/10 rounded-2xl px-5 py-4">
                    <div className="font-display text-3xl text-[var(--primary)]">
                      100%
                    </div>

                    <div className="text-sm text-muted-foreground">
                      Fabric Safe
                    </div>
                  </div>

                  <div className="bg-[var(--card)] border border-[var(--ink)]/10 rounded-2xl px-5 py-4">
                    <div className="font-display text-3xl text-[var(--primary)]">
                      Pro
                    </div>

                    <div className="text-sm text-muted-foreground">
                      Treatment
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Premium Banner */}

        <div className="mt-24 bg-[var(--ink)] text-[var(--background)] rounded-[40px] p-10 md:p-16 shadow-pop-coral">
          <div className="max-w-4xl">
            <span className="font-mono-cap text-[11px] text-[var(--butter)]">
              QUALITY GUARANTEE
            </span>

            <h3 className="mt-4 font-display text-[clamp(2rem,4vw,4rem)] leading-[0.95]">
              Restoring freshness while protecting every fabric.
            </h3>

            <p className="mt-6 text-[var(--background)]/70 text-lg max-w-2xl">
              We focus on fabric longevity, garment safety and exceptional
              cleanliness so your favorite pieces continue looking their best.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
