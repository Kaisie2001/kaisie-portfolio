import type { Metadata } from "next";
import Link from "next/link";
import { LocalLifeDemoApp } from "./LocalLifeDemoApp";

export const metadata: Metadata = {
  title: "Local-life Planning Agent Demo",
  description:
    "Try the local trip planner from a two-person Meituan AI Hackathon project. Bookings and orders are simulated.",
};

export default function LocalLifePlanningAgentDemoPage() {
  return (
    <div
      data-dark-work-page="true"
      className="min-h-0 flex-1 overflow-y-auto bg-[#050505] text-[#f5f3ef]"
    >
      <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f23838]">
          Interactive prototype
        </p>

        <div className="mt-8 flex justify-center">
          <div
            className="flex h-[min(844px,calc(100dvh-8rem))] w-full max-w-[390px] flex-col overflow-hidden rounded-[32px] border border-white/15 bg-[#f5f6f8] text-stone-900 shadow-[0_24px_60px_rgba(0,0,0,0.65)] ring-1 ring-white/10"
            aria-label="Local-life planning demo prototype shell"
          >
            <div className="flex shrink-0 items-center justify-center border-b border-stone-200/70 bg-[#141413] px-4 py-3">
              <div className="h-1.5 w-24 rounded-full bg-white/25" aria-hidden />
            </div>
            <LocalLifeDemoApp mode="full" />
          </div>
        </div>

        <Link
          href="/work/local-life-planning-agent"
          className="mt-10 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400 underline decoration-white/25 underline-offset-4 transition hover:text-[#f5f3ef] hover:decoration-[#f23838]"
        >
          ← Back to case study
        </Link>
      </div>
    </div>
  );
}
