"use client";

import { usePathname } from "next/navigation";
import { storeConfig } from "@/config/store.config";

export function AnnouncementBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <div className="bg-espresso text-cream text-center text-[11px] sm:text-xs tracking-[0.08em] uppercase px-4 py-2 font-medium relative z-50">
      {storeConfig.features.announcementText}
    </div>
  );
}
