// src/components/sections/JsonLdSection.tsx

/** Structured data (JSON-LD) for local business SEO. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Wash-e Laundry",
    image: "https://dhulai.example/og.jpg",
    description: "Premium laundry & dry cleaning with free doorstep pickup across India.",
    areaServed: "IN",
    telephone: "+91-81890-38398",
    priceRange: "₹₹",
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "12400" },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
