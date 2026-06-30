// src/components/sections/BlogGrid.tsx

import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

const posts = [
  {
    slug: "how-to-care-for-silk",
    title: "How to care for silk clothes at home",
    desc: "Simple techniques used by fabric specialists to preserve softness, shine and durability.",
    tag: "Fabric Care",
    featured: true,
  },
  {
    slug: "removing-stubborn-stains",
    title: "Removing stubborn stains without damaging fabric",
    desc: "Professional stain removal insights for everyday garments.",
    tag: "Tips",
  },
  {
    slug: "dry-cleaning-vs-wash",
    title: "Dry cleaning vs regular washing explained",
    desc: "Understand which method protects your clothes best.",
    tag: "Guide",
  },
  {
    slug: "winter-fabric-care",
    title: "Winter garment care guide",
    desc: "Protect wool, cashmere and delicate winter fabrics.",
    tag: "Fabric Care",
  },
  {
    slug: "laundry-mistakes",
    title: "5 laundry mistakes shortening fabric life",
    desc: "Small habits that can quietly damage clothing over time.",
    tag: "Tips",
  },
];

export function BlogGrid() {
  const featured = posts.find((post) => post.featured);
  const remaining = posts.filter((post) => !post.featured);

  return (
    <section className="py-24 px-5">
      <div className="max-w-7xl mx-auto">
        {/* Featured Article */}

        <Link
          to="/blog/$slug"
          params={{ slug: featured!.slug }}
          className="group block relative overflow-hidden rounded-[40px] bg-[var(--ink)] text-[var(--background)] p-10 md:p-16 shadow-pop-coral"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--coral)]/20 blur-3xl rounded-full" />

          <div className="relative z-10 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--background)]/10 border border-[var(--background)]/10">
              <span className="font-mono-cap text-[11px] text-[var(--butter)]">
                FEATURED ARTICLE
              </span>
            </div>

            <h2 className="mt-8 font-display text-[clamp(2.5rem,5vw,5rem)] leading-[0.92] heading">
              {featured?.title}
            </h2>

            <p className="mt-6 max-w-2xl text-lg text-[var(--background)]/70">
              {featured?.desc}
            </p>

            <div className="mt-10 inline-flex items-center gap-2 text-[var(--butter)] font-semibold">
              Read Full Story
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </Link>

        {/* Editorial Grid */}

        <div className="grid lg:grid-cols-12 gap-8 mt-10">
          {remaining.map((post, index) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className={`group relative overflow-hidden bg-[var(--card)] border border-[var(--ink)]/10 rounded-[32px] p-8 shadow-soft hover:-translate-y-1 transition-all duration-300 ${
                index === 0
                  ? "lg:col-span-7"
                  : index === 1
                    ? "lg:col-span-5"
                    : "lg:col-span-4"
              }`}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-[var(--butter)]/40 to-transparent" />

              <div className="relative z-10">
                <div className="font-mono-cap text-[11px] text-[var(--coral)] mb-5">
                  {post.tag}
                </div>

                <h3 className="font-display text-2xl md:text-3xl leading-tight group-hover:text-[var(--primary)] transition-colors">
                  {post.title}
                </h3>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {post.desc}
                </p>

                <div className="mt-8 flex items-center gap-2 text-[var(--primary)] font-semibold">
                  Read Article
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Editorial Statement */}

        <div className="mt-16 text-center">
          <p className="font-display text-3xl md:text-5xl leading-tight max-w-4xl mx-auto">
            Better laundry starts with better knowledge.
          </p>

          <p className="mt-5 text-muted-foreground max-w-2xl mx-auto">
            Discover expert garment care advice, fabric guides, stain removal
            techniques and professional laundry insights from the Wash-e-Laundry
            team.
          </p>
        </div>
      </div>
    </section>
  );
}
