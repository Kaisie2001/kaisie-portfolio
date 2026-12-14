"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

type LocaleText = { en: string; zh: string };

const BASE_APP_URL = "https://tracewall.netlify.app/";

const PILOT_CASES = [
  {
    routeId: "central",
    name: {
      en: "Central Tower · Level 18",
      zh: "中环商业大厦 · 18 楼退租复原",
    },
    district: { en: "Central, HK · 320 m²", zh: "香港中环 · 320 m² 分隔面积" },
    pathway: {
      en: "Plan C: CLT hybrid partition (-37%)",
      zh: "方案 C：CLT 轻钢混合分隔（降碳 37%）",
    },
    baseline: "6,840 kgCO₂e",
    best: "4,280 kgCO₂e",
    saving: "-37% (-2,560 kgCO₂e)",
    status: { en: "Module D Locked · 82%", zh: "Module D 待解锁 · 82%" },
  },
  {
    routeId: "harbour",
    name: {
      en: "Harbour Business Centre",
      zh: "海港商业中心 · 低碳翻新评估",
    },
    district: { en: "Wan Chai, HK · Upgrade Study", zh: "香港湾仔 · 低碳改造方案对比" },
    pathway: {
      en: "Design option comparison (-12%)",
      zh: "多材质替代方案基准评估（降碳 12%）",
    },
    baseline: "11,880 kgCO₂e",
    best: "10,420 kgCO₂e",
    saving: "-12% (-1,460 kgCO₂e)",
    status: { en: "Screening Only · 68%", zh: "初筛阶段 · 68%" },
  },
  {
    routeId: "kowloon",
    name: {
      en: "Kowloon Bay Flex Office",
      zh: "九龙湾共享办公 · 循环拆解试点",
    },
    district: { en: "Kowloon Bay, HK · 410 m²", zh: "香港九龙湾 · 410 m² 拆改试点" },
    pathway: {
      en: "Plan C: Reuse-led modular (-22%)",
      zh: "方案 C：可复用模块化分隔（降碳 22%）",
    },
    baseline: "8,610 kgCO₂e",
    best: "6,720 kgCO₂e",
    saving: "-22% (-1,890 kgCO₂e)",
    status: { en: "Claim-Ready · 91%", zh: "可披露就绪 · 91%" },
  },
];

export function TraceWallShowcase() {
  const { lang } = useLanguage();
  const zh = lang === "zh";
  const t = (pair: LocaleText) => (zh ? pair.zh : pair.en);

  const [reloadTick, setReloadTick] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const portalRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomed]);

  const scrollToLiveApp = () => {
    portalRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      data-dark-work-page="true"
      className="min-h-0 flex-1 overflow-y-auto bg-[#050505] text-[#f5f3ef]"
    >
      <article
        className="mx-auto max-w-5xl px-6 py-12 sm:py-16"
        lang={zh ? "zh-CN" : "en"}
      >
        {/* Top bar */}
        <div className="mb-10 flex items-center justify-between gap-4">
          <Link
            href="/#gallery"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400 underline decoration-white/25 underline-offset-4 transition hover:text-[#f5f3ef]"
          >
            ← {zh ? "返回精选作品" : "Selected Works"}
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f23838]">
            {zh
              ? "ESG 与循环建筑 · 在线 B2B SaaS 原型"
              : "ESG & Circular Built Environment · Live SaaS"}
          </span>
        </div>

        {/* Concise Hero + Direct Interactive Portal CTAs */}
        <header className="space-y-6 pb-12">
          <div className="space-y-2">
            <h1 className="font-display text-3xl font-normal tracking-tight text-[#f5f3ef] sm:text-5xl">
              TraceWall-HK
            </h1>
            <p className="font-mono text-xs tracking-wide text-stone-400 sm:text-sm">
              {zh
                ? "香港商厦室内分隔系统 · 本地化数字材料护照与动态情景 LCA 平台"
                : "Hong Kong-Localised Partition Material Passport & Scenario LCA Platform"}
            </p>
          </div>

          <p className="max-w-3xl text-[15px] leading-relaxed text-[#c8c4bc] sm:text-[16px]">
            {zh
              ? "香港商业写字楼每 3–6 年便因租约更替而大规模拆除重建室内隔断墙，使高周转装修成为建筑 ESG 披露中的“数据黑洞”。TraceWall-HK 将颗粒度从笼统建材切换至可追踪的“分隔墙体系统”，在保留供应商原始 EPD 证据的同时叠加香港本地化核算与退租循环结算，并提供可交互的在线工作台。"
              : "Short 3–6 year commercial leases in Hong Kong turn interior office partitions into repeated demolition waste and an invisible ESG blind spot. TraceWall-HK shifts accounting from generic materials to auditable partition systems—preserving supplier EPD provenance while layering Hong Kong localization, multi-cycle LCA modeling, and live interactive decision workflows."}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={BASE_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#f23838] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition hover:bg-[#d92b2b]"
            >
              {zh ? "打开在线交互平台 ↗" : "Launch Live Platform ↗"}
            </a>
            <a
              href="https://github.com/Kaisie2001/2010-project2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.04] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#f5f3ef] transition hover:border-white/50 hover:bg-white/[0.09]"
            >
              GitHub ↗
            </a>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {[
              "System-Level kgCO₂e/m²",
              "3-Layer HK Evidence Pipeline",
              "3 HK Commercial Pilots",
              "ISO 14067 · BEAM Plus · CIC CAT",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 font-mono text-[11px] tracking-wide text-stone-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="space-y-20 border-t border-white/15 pt-14 sm:space-y-24 sm:pt-16">
          {/* 01: Interactive Live Web Channel */}
          <section ref={portalRef} className="space-y-6 scroll-mt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="font-display text-4xl font-light tracking-tight text-[#f23838]/90 sm:text-5xl">
                  01
                </p>
                <h2 className="font-display text-2xl font-normal tracking-tight text-[#f5f3ef] sm:text-3xl">
                  {zh ? "在线交互原型通道" : "Interactive Live Web Workspace"}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#bcb9b2]">
                {zh
                  ? "可直接在下方嵌入网页内操作（点击界面内的 Projects、New Project 或 3 个试点卡片），也可点击右上角全屏访问。"
                  : "Interact directly with the live TraceWall-HK app below—use its internal Explore Projects, pilot cards, or Start New Project controls."}
              </p>
            </div>

            {/* Browser Chrome + Live Root Embed */}
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0d0e0d] shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
              {/* Address & Controls Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0a0b0a] px-4 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="hidden gap-1.5 sm:inline-flex" aria-hidden>
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </span>
                  <code className="truncate rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-stone-300">
                    {BASE_APP_URL}
                  </code>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setReloadTick((n) => n + 1)}
                    className="rounded-md border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-stone-300 transition hover:border-white/35 hover:text-white"
                  >
                    {zh ? "刷新预览" : "Reload"}
                  </button>
                  <a
                    href={BASE_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-[#f23838]/60 bg-[#f23838]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#f5f3ef] transition hover:bg-[#f23838] hover:text-white"
                  >
                    {zh ? "新窗口全屏 ↗" : "Fullscreen ↗"}
                  </a>
                </div>
              </div>

              {/* Navigation Guide Hint */}
              <div className="border-b border-white/10 bg-[#0e0f0e] px-4 py-2 font-mono text-[11px] text-stone-400">
                {zh
                  ? "操作引导：下方网页支持点击 Projects / 3 个香港写字楼试点卡片 / Start New Project，以及右上角 繁中 / EN 切换"
                  : "Interactive guide: inside the embedded app below, click Explore Projects, any Featured Case, Start New Project, or toggle 繁中 / EN"}
              </div>

              {/* Interactive Iframe */}
              <div className="relative w-full bg-white">
                <iframe
                  key={reloadTick}
                  src={BASE_APP_URL}
                  title="TraceWall-HK Live Interactive Platform"
                  loading="lazy"
                  className="h-[580px] w-full border-0 sm:h-[660px]"
                  allow="clipboard-read; clipboard-write"
                />
              </div>
            </div>

            <p className="font-mono text-[11px] text-stone-500">
              {zh
                ? "提示：页面内右上角可直接切换「繁中 / EN」；若浏览器隐私插件限制内嵌框架，请点击右上角「新窗口全屏 ↗」体验完整操作。"
                : "Tip: Use the top-right 繁中 / EN switch inside the live app above, or click Fullscreen ↗ if a browser extension restricts embedded frames."}
            </p>
          </section>

          {/* 02: Refocused Product Problem & System Shift */}
          <section className="space-y-10">
            <div className="space-y-1">
              <p className="font-display text-4xl font-light tracking-tight text-[#f23838]/90 sm:text-5xl">
                02
              </p>
              <h2 className="font-display text-2xl font-normal tracking-tight text-[#f5f3ef] sm:text-3xl">
                {zh
                  ? "为什么聚焦分隔系统，而非单个材料"
                  : "Why Partition Systems Instead of Isolated Materials"}
              </h2>
            </div>

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Crisp Dark Comparison Card (Replaces dense PPT infographics) */}
              <div className="rounded-xl border border-white/12 bg-[#0d0e0d] p-5 sm:p-6 lg:col-span-7">
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400">
                  {zh ? "传统估算 vs TraceWall-HK 系统口径" : "Status Quo vs TraceWall-HK Paradigm"}
                </p>

                <div className="divide-y divide-white/10 text-sm">
                  {[
                    {
                      dim: { en: "Accounting Unit", zh: "核算对象" },
                      old: {
                        en: "Single-material weight or tonnage-only waste log",
                        zh: "单一建材静态碳因子 / 拆改仅按废弃物吨数记录",
                      },
                      now: {
                        en: "Modular partition assembly (stud + board + infill + node)",
                        zh: "可拆卸分隔墙体系统（龙骨 + 面板 + 填充 + 连接节点）",
                      },
                    },
                    {
                      dim: { en: "Time Horizon", zh: "时间边界" },
                      old: {
                        en: "Static single-life handover baseline",
                        zh: "静态单次施工验收视图，忽略退租翻新周期",
                      },
                      now: {
                        en: "50-yr multi-cycle modeling matching 3–6 yr HK leases",
                        zh: "匹配香港 3–6 年租约周转的 50 年动态翻新碳轨迹",
                      },
                    },
                    {
                      dim: { en: "HK Localization", zh: "本地化透明度" },
                      old: {
                        en: "Unadjusted overseas EPD mixed with local defaults",
                        zh: "直接套用海外通用 EPD，混杂本地估算缺乏溯源",
                      },
                      now: {
                        en: "3-layer audit: Raw EPD → HK CAT Check → Scenario Output",
                        zh: "三层透明分离：原始 EPD → 香港 CAT 校核 → 本地情景值",
                      },
                    },
                    {
                      dim: { en: "Lease-End Value", zh: "退租末期结算" },
                      old: {
                        en: "Module C demolition penalty; product identity lost",
                        zh: "退租敲碎送堆填，Module D 循环价值无法量化申报",
                      },
                      now: {
                        en: "QR passport identity unlocks Module C/D circular claims",
                        zh: "墙体护照保留构件身份，量化可复用减碳收益与 ESG 披露",
                      },
                    },
                  ].map((row) => (
                    <div
                      key={row.dim.en}
                      className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-12 sm:gap-4"
                    >
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#f23838] sm:col-span-3">
                        {t(row.dim)}
                      </div>
                      <div className="text-xs leading-relaxed text-stone-500 sm:col-span-4">
                        {t(row.old)}
                      </div>
                      <div className="text-xs leading-relaxed text-[#f5f3ef] sm:col-span-5">
                        {t(row.now)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Concise 2 Bullets */}
              <div className="lg:col-span-5">
                <ul className="space-y-6">
                  <li className="relative pl-5 text-[15px] leading-relaxed text-[#bcb9b2]">
                    <span
                      aria-hidden
                      className="absolute top-[0.58em] left-0 h-1.5 w-1.5 rounded-full bg-[#f23838]"
                    />
                    <span className="font-medium text-[#f5f3ef] underline decoration-[#f23838]/75 decoration-1 underline-offset-4">
                      {zh
                        ? "高周转租约制造的隐性碳排黑洞："
                        : "3–6 year lease churn hides massive recurring carbon."}
                    </span>{" "}
                    {zh
                      ? "香港甲级写字楼频繁退租复原，使石膏板隔墙远早于物理寿命便被敲除送往堆填，现有工具只记废弃物吨位，丢失了构件级的碳排与复用证据。"
                      : "Commercial reinstatement in Hong Kong demolishes drywall long before structural end-of-life. Existing waste logs count tonnage at disposal gates, severing traceability back to assemblies and reuse value."}
                  </li>
                  <li className="relative pl-5 text-[15px] leading-relaxed text-[#bcb9b2]">
                    <span
                      aria-hidden
                      className="absolute top-[0.58em] left-0 h-1.5 w-1.5 rounded-full bg-[#f23838]"
                    />
                    <span className="font-medium text-[#f5f3ef] underline decoration-[#f23838]/75 decoration-1 underline-offset-4">
                      {zh
                        ? "以“可拆卸隔墙”作为最低成本突破口："
                        : "Modular partitions are the clearest circular pilot boundary."}
                    </span>{" "}
                    {zh
                      ? "室内分隔墙高度模块化且直接关系翻新成本，最适合用数字材料护照连接业主、租户、室内设计与拆改承包方。"
                      : "Interior partition systems are modular, reconfigurable, and repeat every tenant handover—making them the sharpest entry point for auditable Scope 3 and BEAM Plus Interiors governance."}
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* 03: Localization & Dynamic Trajectory */}
          <section className="space-y-10">
            <div className="space-y-1">
              <p className="font-display text-4xl font-light tracking-tight text-[#f23838]/90 sm:text-5xl">
                03
              </p>
              <h2 className="font-display text-2xl font-normal tracking-tight text-[#f5f3ef] sm:text-3xl">
                {zh
                  ? "三层香港本地化证据链与动态碳拐点"
                  : "3-Layer HK Localization & Carbon Break-Even"}
              </h2>
            </div>

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:order-1 lg:col-span-5">
                <ul className="space-y-6">
                  <li className="relative pl-5 text-[15px] leading-relaxed text-[#bcb9b2]">
                    <span
                      aria-hidden
                      className="absolute top-[0.58em] left-0 h-1.5 w-1.5 rounded-full bg-[#f23838]"
                    />
                    <span className="font-medium text-[#f5f3ef] underline decoration-[#f23838]/75 decoration-1 underline-offset-4">
                      {zh
                        ? "绝不掩盖原始数据质量："
                        : "Raw EPD provenance stays visible at every step."}
                    </span>{" "}
                    {zh
                      ? "平台明确区分「HK Verified」、「国际 EPD + 待本地 CAT 校核」与「Screening Proxy」三种状态，把中电/港灯电网因子、大湾区跨境运输与本地堆填成本叠加至同一比较基准。"
                      : "TraceWall-HK separates raw supplier EPD records from HK CAT check flags and localized outputs—injecting CLP/HKE grid intensity, GBA freight, and local disposal rules without overwriting evidence boundaries."}
                  </li>
                  <li className="relative pl-5 text-[15px] leading-relaxed text-[#bcb9b2]">
                    <span
                      aria-hidden
                      className="absolute top-[0.58em] left-0 h-1.5 w-1.5 rounded-full bg-[#f23838]"
                    />
                    <span className="font-medium text-[#f5f3ef] underline decoration-[#f23838]/75 decoration-1 underline-offset-4">
                      {zh
                        ? "多次翻新下的碳平衡拐点："
                        : "Multi-cycle break-even reverses upfront carbon bias."}
                    </span>{" "}
                    {zh
                      ? "传统轻钢石膏板（约 21.4–21.5 kgCO₂e/m²）每次退租复原都会触发一次陡增；而生物基复合隔墙（14.8–18.9 kgCO₂e/m²）与 CLT 混合体系（13.4 kgCO₂e/m²）在 1–2 个翻新周期内即实现累计碳反超。"
                      : "Traditional gypsum partitions (~21.4–21.5 kgCO₂e/m²) step upward at every lease reinstatement, whereas bio-based hybrids (14.8–18.9) and CLT hybrid systems (13.4 kgCO₂e/m²) cross the break-even point within 1–2 refurbishment cycles."}
                  </li>
                </ul>
              </div>

              <div className="lg:order-2 lg:col-span-7">
                <figure className="group space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setZoomed(true)}
                    aria-label="Zoom Carbon Trajectory Diagram"
                    className="relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/12 bg-[#f6f4ef] p-2.5 text-left transition hover:border-white/30 sm:p-3"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/projects/tracewall-trajectory.png"
                      alt="Dynamic material comparison and 50-year carbon trajectory break-even"
                      className="h-auto w-full rounded-lg object-contain"
                    />
                    <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-black/75 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-stone-200 opacity-0 transition group-hover:opacity-100">
                      {zh ? "点击放大 ↗" : "Zoom ↗"}
                    </span>
                  </button>
                  <figcaption className="px-1 font-mono text-[11px] leading-relaxed text-stone-400">
                    {zh
                      ? "核心算例逻辑：将香港本地基线因子、材料 DNA 矩阵与 50 年动态翻新周期结合，输出构件数字护照与初步 ESG 合规记录。"
                      : "Core calculation model: combining HK baselines, material DNA matrix, and 50-year lease cycles into modular QR passports and ESG-ready outputs."}
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          {/* 04: Three Hong Kong Pilots (Interactive Triggers) */}
          <section className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="font-display text-4xl font-light tracking-tight text-[#f23838]/90 sm:text-5xl">
                  04
                </p>
                <h2 className="font-display text-2xl font-normal tracking-tight text-[#f5f3ef] sm:text-3xl">
                  {zh
                    ? "三个已上线的香港商厦测试场景"
                    : "Three Live Hong Kong Commercial Pilot Cases"}
                </h2>
              </div>
              <p className="font-mono text-xs text-stone-400">
                {zh
                  ? "以上场景均可在上方在线网页的 Featured Cases 中点开查看完整明细"
                  : "All three cases can be opened interactively via Featured Cases in the live app above"}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {PILOT_CASES.map((pilot) => (
                <div
                  key={pilot.routeId}
                  className="flex flex-col justify-between rounded-xl border border-white/12 bg-[#0d0e0d] p-5 transition hover:border-white/28"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-400">
                        {t(pilot.district)}
                      </span>
                      <span className="rounded-full border border-[#f23838]/40 bg-[#f23838]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#f23838]">
                        {pilot.saving}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-normal text-[#f5f3ef]">
                      {t(pilot.name)}
                    </h3>

                    <p className="text-xs leading-relaxed text-[#bcb9b2]">
                      {t(pilot.pathway)}
                    </p>

                    <div className="grid grid-cols-2 gap-2 border-y border-white/10 py-3 font-mono text-xs">
                      <div>
                        <p className="text-[10px] text-stone-500">
                          {zh ? "基准方案" : "Baseline"}
                        </p>
                        <p className="text-stone-300">{pilot.baseline}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-stone-500">
                          {zh ? "优选方案" : "Best Option"}
                        </p>
                        <p className="text-[#f5f3ef]">{pilot.best}</p>
                      </div>
                    </div>

                    <p className="font-mono text-[11px] text-stone-400">
                      {t(pilot.status)}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={scrollToLiveApp}
                      className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#f5f3ef] underline decoration-[#f23838]/75 underline-offset-4 transition hover:text-[#f23838]"
                    >
                      {zh ? "↑ 前往实时网页查看" : "↑ Open Live Preview"}
                    </button>
                    <a
                      href={BASE_APP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-stone-400 transition hover:text-white"
                    >
                      {zh ? "新窗打开 ↗" : "New tab ↗"}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Final Outcome */}
          <section className="space-y-8 border-t border-white/15 pt-16">
            <div className="text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#f23838]">
                Outcome · Auditable Product Loop
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal tracking-tight text-[#f5f3ef] sm:text-4xl">
                {zh ? "产品闭环与实战产出" : "Final Outcome & Product Loop"}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: "STEP 01",
                  title: { en: "Define Fit-Out Boundary", zh: "界定翻新项目边界" },
                  desc: {
                    en: "Capture district, partition m² and reinstatement vs upgrade scope.",
                    zh: "录入区域、隔墙面积及退租复原或低碳升级类型。",
                  },
                },
                {
                  step: "STEP 02",
                  title: { en: "Configure Assemblies", zh: "配置多组墙体构造" },
                  desc: {
                    en: "Compare stud, panel, infill & bolted connections against baseline.",
                    zh: "并行对比龙骨、板材、填充与螺栓可拆连接节点。",
                  },
                },
                {
                  step: "STEP 03",
                  title: { en: "Audit 3-Layer Evidence", zh: "核验三层证据口径" },
                  desc: {
                    en: "Flag HK CAT checks vs raw overseas EPDs and screening proxies.",
                    zh: "逐行透视原始 EPD、香港本地校核状态与情景输出。",
                  },
                },
                {
                  step: "STEP 04",
                  title: { en: "Claim-Ready ESG Pack", zh: "输出可声明 ESG 结论" },
                  desc: {
                    en: "Translate savings into ISO 14067 / BEAM Plus / HKEX disclosures.",
                    zh: "沉淀符合 ISO 14067、BEAM Plus 与 HKEX 标准的减碳记录。",
                  },
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-xl border border-white/12 bg-[#0d0e0d] p-4"
                >
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#f23838]">
                    {s.step}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#f5f3ef]">
                    {t(s.title)}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-400">
                    {t(s.desc)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Bottom Nav */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-8">
          <Link
            href="/#gallery"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400 underline decoration-white/25 underline-offset-4 transition hover:text-[#f5f3ef]"
          >
            ← {zh ? "返回精选作品墙" : "Back to Selected Works"}
          </Link>
          <Link
            href="/work/velobotics-ai-guide"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-300 underline decoration-[#f23838]/60 underline-offset-4 transition hover:text-[#f5f3ef]"
          >
            {zh
              ? "下一作品 · 自动驾驶观光车 AI 导览 →"
              : "Next · Autonomous Sightseeing AI Guide →"}
          </Link>
        </div>
      </article>

      {/* Lightbox for trajectory chart */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            className="mb-3 self-end rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-xs text-stone-200 transition hover:bg-white/20"
          >
            {zh ? "关闭 ESC" : "Close ESC"}
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] max-w-6xl overflow-auto rounded-xl bg-[#f6f4ef] p-3 shadow-2xl"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/projects/tracewall-trajectory.png"
              alt="Dynamic material comparison and 50-year carbon trajectory break-even"
              className="max-h-[75vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
