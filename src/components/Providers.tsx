"use client";

import { SelectionSoundProvider } from "./SelectionSound";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { GalleryNavigation } from "@/components/gallery/GalleryNavigation";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <SelectionSoundProvider>
        <GalleryNavigation />
        {children}
      </SelectionSoundProvider>
    </LanguageProvider>
  );
}
