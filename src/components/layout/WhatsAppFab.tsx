// src/components/layout/WhatsAppFab.tsx
import { MessageCircle } from "lucide-react";

/** Floating WhatsApp action button fixed to bottom-right. */
export function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/9477774315?text=Hi"
      className="fixed bottom-10 right-5 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-pop hover:-translate-y-1 transition-transform"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
