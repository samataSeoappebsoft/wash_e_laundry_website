const GoogleMap = () => {
  return (
    <div className="w-full h-[450px] overflow-hidden rounded-2xl shadow-lg">
      <iframe
        title="Laundry Service Location"
        src="https://maps.google.com/maps?width=600&height=400&hl=en&q=475,%20SODEPUR%20ROAD,%20BOARD%20GHAR,%20TALANDA%20NEW%20BARRAKPORE%20700110,%20NORTH%2024%20PARGANA,%20INDIA&t=&z=14&ie=UTF8&iwloc=B&output=embed"
        className="w-full h-full border-0"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
};

export default GoogleMap;