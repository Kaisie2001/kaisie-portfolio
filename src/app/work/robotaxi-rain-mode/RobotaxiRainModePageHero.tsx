"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import {
  ROBOTAXI_PROJECT_EYEBROW,
  ROBOTAXI_PROJECT_SUBTITLE,
  ROBOTAXI_PROJECT_TITLE,
} from "./robotaxiProjectCopy";

export function RobotaxiRainModePageHero() {
  const { lang } = useLanguage();

  return (
    <>
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f23838]">
        {ROBOTAXI_PROJECT_EYEBROW[lang]}
      </p>
      <h1 className="mt-3 font-display text-3xl font-normal tracking-tight text-[#f5f3ef] sm:text-4xl">
        {ROBOTAXI_PROJECT_TITLE[lang]}
      </h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#bcb9b2] sm:text-base">
        {ROBOTAXI_PROJECT_SUBTITLE[lang]}
      </p>
    </>
  );
}
