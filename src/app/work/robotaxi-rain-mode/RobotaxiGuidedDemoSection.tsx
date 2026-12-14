"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { GuidedDemoWalkthrough } from "./GuidedDemoWalkthrough";
import {
  GUIDED_DEMO_SECTION_SUBTITLE,
  GUIDED_DEMO_SECTION_TITLE,
} from "./guidedDemoCopy";

/** Static visual walkthrough — frozen scenario only, no live demo */
export function RobotaxiGuidedDemoSection() {
  const { lang } = useLanguage();

  return (
    <section className="mt-14" aria-labelledby="robotaxi-guided-demo">
      <h2
        id="robotaxi-guided-demo"
        className="font-display text-2xl font-normal tracking-tight text-[#f5f3ef] sm:text-[1.65rem]"
      >
        {GUIDED_DEMO_SECTION_TITLE[lang]}
      </h2>
      <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-[#bcb9b2]">
        {GUIDED_DEMO_SECTION_SUBTITLE[lang]}
      </p>
      <div className="mt-10">
        <GuidedDemoWalkthrough />
      </div>
    </section>
  );
}
