import type { Metadata } from "next";
import Link from "next/link";
import { LocalLifeInteractiveDemoPreviewSection } from "./LocalLifeInteractiveDemoPreviewSection";
import { LocalLifePlanningCaseOverview } from "./LocalLifePlanningCaseOverview";
import { LocalLifePlanningDetailSections } from "./LocalLifePlanningDetailSections";
import { LocalLifePlanningPageHero } from "./LocalLifePlanningPageHero";
import { LOCAL_LIFE_PROJECT_META } from "./localLifeProjectCopy";

export const metadata: Metadata = {
  title: LOCAL_LIFE_PROJECT_META.title,
  description: LOCAL_LIFE_PROJECT_META.description,
};

export default function LocalLifePlanningAgentPage() {
  return (
    <div
      data-dark-work-page="true"
      className="min-h-0 flex-1 overflow-y-auto bg-[#050505] text-[#f5f3ef]"
    >
      <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
        <LocalLifePlanningPageHero />

        <LocalLifePlanningCaseOverview />

        <LocalLifeInteractiveDemoPreviewSection />

        <LocalLifePlanningDetailSections />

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
