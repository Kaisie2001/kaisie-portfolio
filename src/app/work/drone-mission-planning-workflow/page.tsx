import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Drone Mission Planning Workflow",
  description:
    "Concept: drone mission planning workflow — mission workflow and AI-powered operations.",
};

export default function DroneMissionPlanningPage() {
  return (
    <div
      data-dark-work-page="true"
      className="min-h-0 flex-1 overflow-y-auto bg-[#050505] text-[#f5f3ef]"
    >
      <div className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f23838]">
          Product analysis · Operations Workflow
        </p>
        <p className="copy-cn text-stone-400">产品分析 · 无人机任务流程</p>
        <h1 className="mt-4 font-display text-3xl font-normal tracking-tight text-[#f5f3ef] sm:text-4xl">
          Drone Mission Planning Workflow
        </h1>
        <p className="copy-cn mt-2 text-stone-400">无人机任务规划工作流</p>
        <p className="mt-6 text-[15px] leading-relaxed text-[#c8c4bc] sm:text-base">
          This workflow defines mission planning, validation, and logging where
          airspace constraints, mission steps, and telemetry expectations must
          align with field operations and product requirement documentation for
          AI-powered operations.
        </p>
        <p className="copy-cn mt-4 text-stone-400">
          该工作流定义任务规划、校验与日志机制，使空域约束、任务步骤与遥测预期与现场运营及产品需求文档在
          AI 运营提效场景下保持一致。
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
