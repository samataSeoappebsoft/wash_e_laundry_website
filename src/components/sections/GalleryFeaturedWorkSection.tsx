import { ArrowUpRight } from "lucide-react";

export function GalleryFeaturedWork() {
  const projects = [
    {
      category: "Luxury Garment Care",
      title: "Designer Wear Restoration",
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&q=80",
    },
    {
      category: "Premium Shoe Cleaning",
      title: "Sneaker Deep Cleaning Project",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400&q=80",
    },
    {
      category: "Home Fabric Care",
      title: "Curtains & Upholstery Refresh",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1400&q=80",
    },
  ];

  return (
    <section className="py-32 px-5 bg-[var(--surface)]">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}

        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <span className="font-mono-cap text-[11px] text-[var(--coral)]">
              FEATURED WORK
            </span>

            <h2 className="mt-4 font-display text-[clamp(3rem,6vw,6rem)] leading-[0.92]">
              Exceptional care.
              <br />
              Exceptional results.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-lg text-muted-foreground leading-relaxed">
              A closer look at some of the garments, footwear and household
              fabrics that have gone through our professional cleaning and
              restoration process.
            </p>
          </div>
        </div>

        {/* Projects */}

        <div className="mt-20 space-y-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group grid lg:grid-cols-12 gap-8 items-center border-b border-[var(--ink)]/10 pb-8"
            >
              <div className="lg:col-span-7 overflow-hidden rounded-[36px]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-[420px] object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="lg:col-span-5">
                <div className="font-mono-cap text-[11px] text-[var(--coral)]">
                  0{index + 1}
                </div>

                <div className="mt-4 text-sm uppercase tracking-[0.2em] text-muted-foreground">
                  {project.category}
                </div>

                <h3 className="mt-4 font-display text-5xl leading-[0.95]">
                  {project.title}
                </h3>

                <p className="mt-5 text-muted-foreground leading-relaxed">
                  Carefully treated using fabric specific methods, advanced
                  cleaning technologies and detailed quality inspections.
                </p>

                <div className="mt-8 flex items-center gap-3 text-[var(--primary)] font-semibold">
                  View Project
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Statement */}

        <div className="mt-24 text-center">
          <div className="inline-block max-w-4xl">
            <h3 className="font-display text-[clamp(2rem,4vw,4rem)] leading-[0.95]">
              Every image tells a story of
              <span className="italic text-[var(--coral)]"> precision,</span>
              <br />
              care and craftsmanship.
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
