export function Logo() {
  return (
    <div className="relative w-11 h-11 rounded-full bg-[var(--ink)] flex items-center justify-center shadow-soft overflow-hidden">
      <div className="absolute inset-1.5 rounded-full border-[1.5px] border-dashed border-[var(--butter)]/70 spin-slow" />

      <img
        src="/Wash Brand-04-04.png"
        alt="Logo"
        className="w-8 h-8 object-contain z-10"
      />
    </div>
  );
}
