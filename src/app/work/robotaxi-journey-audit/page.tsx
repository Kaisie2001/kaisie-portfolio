import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Robotaxi Journey Audit",
  description:
    "Concept: robotaxi journey audit — product operations and cross-functional execution.",
};

export default function RobotaxiJourneyAuditPage() {
  return (
    <div
      data-dark-work-page="true"
      className="min-h-0 flex-1 overflow-y-auto bg-[#050505] text-[#f5f3ef]"
    >
      <div className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f23838]">
          Product analysis · Autonomous Mobility
        </p>
        <p className="copy-cn text-stone-400">产品分析 · 自动驾驶出行</p>
        <h1 className="mt-4 font-display text-3xl font-normal tracking-tight text-[#f5f3ef] sm:text-4xl">
          Robotaxi Journey Audit
        </h1>
        <p className="copy-cn mt-2 text-stone-400">Robotaxi 旅程审计</p>
        <p className="mt-6 text-[15px] leading-relaxed text-[#c8c4bc] sm:text-base">
          Concept project placeholder. I designed this thread to audit robotaxi
          user journeys end-to-end—pickup, routing, disengagements, remote
          assistance, and operator handoff—so product operations teams can
          coordinate repeatable reviews with map and navigation and safety
          partners.
        </p>
        <p className="copy-cn mt-4 text-stone-400">
          该方向旨在端到端审计 Robotaxi
          用户旅程（接单、路线、接管、远程协助与运营交接），使产品运营团队可与地图导航及安全伙伴协同开展可重复的评审机制。
        </p>
        <Link
          href="/#gallery"
          className="mt-12 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400 underline decoration-white/25 underline-offset-4 transition hover:text-[#f5f3ef]"
        >
          ← Back to Selected Works · 返回精选作品墙
        </Link>
      </div>
    </div>
  );
}
