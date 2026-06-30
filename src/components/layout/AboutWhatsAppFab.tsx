import { MessageCircle } from "lucide-react";

/** Floating WhatsApp action button. */
export function AboutWhatsAppFab() {
  return (
    <a
      href="https://wa.me/9876543210"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="
        fixed
        bottom-5
        right-5
        z-[9999]
        w-14
        h-14
        rounded-full
        bg-[#25D366]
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
      <MessageCircle size={24} />
    </a>
  );
}