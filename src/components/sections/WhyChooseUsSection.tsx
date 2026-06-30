export function WhyChooseUs() {
  const items = [
    "Free Pickup & Delivery",
    "24 Hour Turnaround",
    "Eco Friendly Detergents",
    "Advanced Cleaning Technology",
    "Expert Fabric Specialists",
    "Quality Checked Delivery",
  ];

  return (
    <section className="why-us">
      <div className="container">
        <h2>Why Customers Choose Us</h2>

        <div className="why-grid">
          {items.map((item) => (
            <div key={item} className="why-card">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}