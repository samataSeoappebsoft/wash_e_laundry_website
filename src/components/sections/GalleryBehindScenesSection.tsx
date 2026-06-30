// src/components/sections/GalleryBehindScenesSection.tsx

export function GalleryBehindScenes() {
  const images = [
    "/images/gallery/1.png",
    "/images/gallery/2.png",
    "/images/gallery/3.png",
    "/images/gallery/4.png",
    "/images/gallery/5.png",
    "/images/gallery/6.png",
    "/images/gallery/7.png",
    "/images/gallery/8.png",
    "/images/gallery/9.png",
    "/images/gallery/10.png",
    "/images/gallery/11.png",
    "/images/gallery/12.png",
  ];

  return (
    <section className="py-16 md:py-20 lg:py-28 px-5 bg-[var(--surface)]">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="font-mono-cap text-[11px] uppercase tracking-[0.25em] text-[var(--coral)]">
            Behind The Scenes
          </span>

          <h2 className="mt-4 font-display font-medium text-[clamp(2rem,5vw,4.5rem)] leading-tight">
            A glimpse into
            <br />
            our everyday work.
          </h2>

          <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
            Every image reflects our commitment to quality, hygiene and
            professional garment care. Here is a look inside our everyday
            operations.
          </p>
        </div>

        {/* Gallery */}
        <div className="mt-16 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="break-inside-avoid overflow-hidden rounded-[24px] bg-white border border-[var(--ink)]/10 shadow-soft"
            >
              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                className="w-full h-auto block"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="mt-16 max-w-3xl mx-auto text-center">
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Every photograph showcases the people, equipment and processes that
            help us deliver clean, fresh and professionally cared for garments
            every single day.
          </p>
        </div>
      </div>
    </section>
  );
}
