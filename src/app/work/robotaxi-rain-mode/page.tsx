import type { Metadata } from "next";
import Link from "next/link";
import { RobotaxiRainModeCaseStudy } from "./RobotaxiRainModeCaseStudy";
import { RobotaxiRainModePageClient } from "./RobotaxiRainModePageClient";
import { RobotaxiRainModePageHero } from "./RobotaxiRainModePageHero";
import { ROBOTAXI_PROJECT_META } from "./robotaxiProjectCopy";

export const metadata: Metadata = {
  title: ROBOTAXI_PROJECT_META.title,
  description: ROBOTAXI_PROJECT_META.description,
};

export default function RobotaxiRainModePage() {
  return (
    <div
      data-dark-work-page="true"
      className="min-h-0 flex-1 overflow-y-auto bg-[#050505] text-[#f5f3ef]"
    >
      <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
        <RobotaxiRainModePageHero />

        <RobotaxiRainModeCaseStudy />

        <RobotaxiRainModePageClient />

        <Link
          href="/#gallery"
          className="mt-12 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400 underline decoration-white/25 underline-offset-4 transition hover:text-[#f5f3ef] hover:decoration-[#f23838]"
        >
          ← Back to Selected Works · 返回精选作品墙
        </Link>
      </div>
    </div>
  );
}
