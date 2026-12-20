"use client";

import { LanguageProvider } from "@/contexts/LanguageContext";
import { GalleryNavigation } from "@/components/gallery/GalleryNavigation";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <GalleryNavigation />
      {children}
    </LanguageProvider>
  );
}
