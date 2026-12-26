"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { storeConfig } from "@/config/store.config";

export function WhatsAppFloat() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <a
      href={storeConfig.brand.socials.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-30 w-12 h-12 rounded-full bg-espresso text-cream shadow-lg flex items-center justify-center hover:bg-espresso-dark hover:scale-105 transition-all"
    >
      <MessageCircle className="w-5 h-5" />
    </a>
  );
}
