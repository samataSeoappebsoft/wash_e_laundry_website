import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTopFab() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className="
        fixed
        bottom-28
        right-5
        z-[9999]
        w-14
        h-14
        rounded-full
        bg-[var(--ink)]
        text-white
        shadow-lg
        flex
        items-center
        justify-center
        transition-all
        duration-300
        hover:-translate-y-1
      "
    >
      <ArrowUp size={22} />
    </button>
  );
}