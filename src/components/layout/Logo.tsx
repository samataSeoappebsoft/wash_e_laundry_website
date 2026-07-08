export function Logo() {
  return (
    <div className="relative w-11 h-11 ">
      <div className="absolute inset-1.5 rounded-full border-[1.5px] border-dashed border-[var(--butter)]/70 spin-slow" />

      <img
        src="/Wash Brand-04-04.png"
        alt="Logo"
        className="w-11 h-11 object-contain z-10"
      />
    </div>
  );
}
