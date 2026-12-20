"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

type LocaleText = { en: string; zh: string };

const VOICE_DEMO_TABS = [
  {
    id: "lab",
    label: {
      en: "LUM Voice Lab · Pronunciation, LED & Expressions",
      zh: "LUM 语音工作台 · 发音纠正 × 全量表情 × P4.75 LED",
    },
    src: "/demos/lum-voice/expression-lab.html",
    hint: {
      en: "Latest LUM Voice Lab: Base Voice / Empty Patrol Production, Original & P4.75 LED preview, Speaking overlay, Pronunciation Override & 41 patrol texts.",
      zh: "最新版语音工作台（LUM Voice Lab）：含 Base Voice / 空车巡游切换、Original 与 P4.75 LED 点阵视效、Speaking 口型叠加、发音纠正及 41 条台词库。",
    },
  },
  {
    id: "director",
    label: {
      en: "Voice Director · Library & AI Plan",
      zh: "Voice Director · 样本库 & AI 导演台",
    },
    src: "/demos/lum-voice/index.html",
    hint: {
      en: "Switch between Reference Library (20 curated lines) & AI Director; click “生成 Voice Plan → 生成并播放” to hear voice + expression sync.",
      zh: "可切换 Reference Library（20 条实测样本库）与 AI Director，点击「生成 Voice Plan → 生成并播放」即可实时试听与同步表情。",
    },
  },
  {
    id: "workbench",
    label: {
      en: "Reference A/B Workbench",
      zh: "音色对比与参数标定台",
    },
    src: "/demos/lum-voice/reference-workbench.html",
    hint: {
      en: "A/B voice auditioning workbench with expression preview, manual Voice Style tagging & MiniMax parameter logging.",
      zh: "支持多条参考语音分组试听、A/B 盲听对比与人工音色评价记录的早期标定工作台。",
    },
  },
] as const;

const CHARACTER_SHEET = {
  src: "/images/projects/budi-character-design.png",
  alt: {
    en: "BUDI 3D companion character design sheet with wheel-inspired crown rings, translucent visor, three views, and 5 expressions",
    zh: "BUDI 智能伙伴 3D 角色设计方案：车轮灵感顶饰、透明面罩、三视图与 5 种基础表情",
  },
  caption: {
    en: "BUDI Character Design Sheet — wheel-inspired top rings & side ear modules, translucent visor, warm LED eyes, three-view turnaround & 5 expressions.",
    zh: "BUDI 角色设计方案 — 源自车轮/轮毂的顶部环状结构与侧置耳机模组、烟透面罩、三视图与五态基础表情。",
  },
};

export function VeloboticsShowcase() {
  const { lang } = useLanguage();
  const zh = lang === "zh";
  const t = (pair: LocaleText) => (zh ? pair.zh : pair.en);

  const [hmiReload, setHmiReload] = useState(0);
  const [voiceTabId, setVoiceTabId] =
    useState<(typeof VOICE_DEMO_TABS)[number]["id"]>("lab");
  const [voiceReload, setVoiceReload] = useState(0);
  const [charReload, setCharReload] = useState(0);
  const [ymReload, setYmReload] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const hmiSectionRef = useRef<HTMLElement | null>(null);
  const voiceSectionRef = useRef<HTMLElement | null>(null);
  const ymSectionRef = useRef<HTMLDivElement | null>(null);

  const activeVoiceTab =
    VOICE_DEMO_TABS.find((tab) => tab.id === voiceTabId) ?? VOICE_DEMO_TABS[0];

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomed]);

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
              ? "智行者科技有限公司 · 产品经理实习生"
              : "Beijing Velobotics · Product Management Intern"}
          </span>
        </div>

        {/* Concise Hero */}
        <header className="space-y-6 pb-12">
          <div className="space-y-2">
            <h1 className="font-display text-3xl font-normal tracking-tight text-[#f5f3ef] sm:text-5xl">
              {zh
                ? "智驾观光车 HMI 交互、语音工作台与 AI 角色设计"
                : "BUDI Cockpit HMI, Voice Director & AI Companion Design"}
            </h1>
            <p className="font-mono text-xs tracking-wide text-stone-400 sm:text-sm">
              {zh
                ? "离线车机 HMI 模拟器 · LUM Voice Lab 语音试听、发音纠正与 P4.75 LED 表情预览 · 2.5D 角色动作测试台 · 圆明园大水法 Three.js 漫游原型"
                : "Offline cockpit HMI simulator · LUM Voice Lab for voice comparison, pronunciation and P4.75 LED previews · 2.5D Motion Rig for testing character movements · Playable Three.js scene of the Dashuifa ruins"}
            </p>
          </div>

          <p className="max-w-3xl text-[15px] leading-relaxed text-[#c8c4bc] sm:text-[16px]">
            {zh
              ? "运营数据显示，很少有游客使用无人观光车上的 AI 导览。我设计了一个探索游戏，让 BUDI 在游客接近景点时主动开口。我负责角色形象、性格和语音交互设计，用 MiniMax TTS 测试音色、语调与表情的配合。我独立开发并验证了这里的四个网页 Demo。大水法是我用 Three.js 和 WebGL 搭建的圆明园 10 站导览原型中的一站。研发团队实现了我设计的角色和交互方案。我参与的实车测试涵盖车前柔性屏的表情显示、车载语音，以及 BUDI 在车机 HMI 上的呈现和交互效果。"
              : "Few visitors used the AI guide on our driverless sightseeing shuttles, so I designed a game in which BUDI speaks up as visitors approach each stop. I designed BUDI’s appearance, personality and voice interactions, using MiniMax TTS to test how tone and intonation worked with each expression. I independently built and tested all four web demos. Dashuifa is one of ten stops in the Yuanmingyuan tour I prototyped in Three.js and WebGL. The engineering team implemented my character and interaction designs. During in-vehicle testing, I helped evaluate the facial expressions on the shuttle’s flexible front display, the onboard voice prompts and how BUDI looked and responded on the cockpit screen."}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() =>
                hmiSectionRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                })
              }
              className="inline-flex items-center gap-2 rounded-full bg-[#f23838] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition hover:bg-[#d92b2b]"
            >
              {zh ? "体验车机 HMI Demo ↓" : "Try Cockpit HMI ↓"}
            </button>
            <button
              type="button"
              onClick={() =>
                voiceSectionRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                })
              }
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#f5f3ef] transition hover:border-white/50 hover:bg-white/[0.09]"
            >
              {zh ? "体验语音纠音工作台 ↓" : "Try Voice Lab ↓"}
            </button>
            <button
              type="button"
              onClick={() =>
                ymSectionRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                })
              }
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#f5f3ef] transition hover:border-white/50 hover:bg-white/[0.09]"
            >
              {zh ? "试玩圆明园 3D 场景 ↓" : "Play 3D Yuanmingyuan ↓"}
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {[
              "BUDI-HMI-Demo (2048×1280)",
              "LUM Voice Lab (Pronunciation + LED)",
              "2.5D Motion Rig (V0.21120)",
              "Three.js Yuanmingyuan 3D",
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
          {/* 01: Interactive Cockpit HMI Demo */}
          <section ref={hmiSectionRef} className="space-y-8 scroll-mt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="font-display text-4xl font-light tracking-tight text-[#f23838]/90 sm:text-5xl">
                  01
                </p>
                <h2 className="font-display text-2xl font-normal tracking-tight text-[#f5f3ef] sm:text-3xl">
                  {zh
                    ? "车机 HMI 交互演示系统（BUDI-HMI-Demo）"
                    : "Interactive Cockpit HMI Demo (BUDI-HMI-Demo)"}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#bcb9b2]">
                {zh
                  ? "完整自包含离线车机工程：关闭首次对讲机引导卡后，点击右上角「模拟」或拖拽屏幕中的 BUDI 角色，即可触发真实语音与状态流转。"
                  : "Self-contained 2048×1280 cockpit simulator: dismiss the 3-step onboarding card, click “模拟” or drag BUDI to test live transitions & speech."}
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0d0e0d] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0a0b0a] px-4 py-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="hidden gap-1.5 sm:inline-flex" aria-hidden>
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </span>
                  <code className="rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-stone-300">
                    BUDI-HMI-Offline · 2048×1280 Canvas · Character V0.21120
                  </code>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setHmiReload((n) => n + 1)}
                    className="rounded-md border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-stone-300 transition hover:border-white/35 hover:text-white"
                  >
                    {zh ? "重置初始引导" : "Reset Walkthrough"}
                  </button>
                  <a
                    href="/demos/budi-hmi.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-[#f23838]/60 bg-[#f23838]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#f5f3ef] transition hover:bg-[#f23838] hover:text-white"
                  >
                    {zh ? "新窗口全屏 ↗" : "Fullscreen ↗"}
                  </a>
                </div>
              </div>

              <div className="aspect-[16/10] w-full bg-[#111]">
                <iframe
                  key={hmiReload}
                  src="/demos/budi-hmi.html"
                  title="BUDI Autonomous Sightseeing Cockpit HMI Demo"
                  loading="lazy"
                  className="h-full w-full border-0"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-white/12 bg-[#0d0e0d] p-5">
                <p className="text-[15px] leading-relaxed text-[#bcb9b2]">
                  <span className="font-medium text-[#f5f3ef] underline decoration-[#f23838]/75 decoration-1 underline-offset-4">
                    {zh
                      ? "对讲机三步引导与间歇唤醒提示："
                      : "Walkie-talkie onboarding & low-friction wake cues."}
                  </span>{" "}
                  {zh
                    ? "针对游客不知何时开口的问题，开屏嵌入对讲机 3 步物理操作引导卡片（底层启用原生 inert 防误触）；关闭后通过可拖拽的 BUDI 形象与周期气泡提示「咘嘀咘嘀，讲讲这里！」。"
                    : "Solves the first-use barrier with a 3-step physical PTT card overlay (using native inert lock until dismissed) followed by intermittent speech prompts tracking BUDI."}
                </p>
              </div>
              <div className="rounded-xl border border-white/12 bg-[#0d0e0d] p-5">
                <p className="text-[15px] leading-relaxed text-[#bcb9b2]">
                  <span className="font-medium text-[#f5f3ef] underline decoration-[#f23838]/75 decoration-1 underline-offset-4">
                    {zh
                      ? "全场景状态机与异常兜底闭环："
                      : "Deterministic state machine & safety/inactivity recovery."}
                  </span>{" "}
                  {zh
                    ? "覆盖景点讲解（STOP04 追问 / 断网与知识缺口兜底）、120 秒无互动回收、5 分钟续时与 1 分钟告别模拟，兼顾 Thinking / Jump / Melt / Speaking Swing 动效隔离。"
                    : "Handles landmark narration, multi-turn Q&A, network/knowledge fallbacks, 120s inactivity recovery, 5-min reminder, and debounced event isolation across Thinking, Jump & Melt states."}
                </p>
              </div>
            </div>
          </section>

          {/* 02: Full LUM Voice Director & Expression Lab Web Demo */}
          <section ref={voiceSectionRef} className="space-y-8 scroll-mt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="font-display text-4xl font-light tracking-tight text-[#f23838]/90 sm:text-5xl">
                  02
                </p>
                <h2 className="font-display text-2xl font-normal tracking-tight text-[#f5f3ef] sm:text-3xl">
                  {zh
                    ? "LUM 语音工作台与全量表情实验室（实操网页版）"
                    : "LUM Voice Director & Expression Lab (Live Web Workbench)"}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#bcb9b2]">
                {zh
                  ? "直接接入原版工作台网页：包含「Base Voice / 空车巡游」模式、发音纠正（Pronunciation Override）、Original 与 P4.75 LED 点阵表情预览、Speaking 叠加与 41 条台词库。"
                  : "Live integrated Voice Lab & Director workbench featuring Base Voice / Empty Patrol switching, Pronunciation Override, Original & P4.75 LED expressions, Speaking overlay & 41 patrol texts."}
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0d0e0d] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 bg-[#121312] px-3 py-2.5 sm:px-4">
                {VOICE_DEMO_TABS.map((tab) => {
                  const selected = tab.id === activeVoiceTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setVoiceTabId(tab.id)}
                      className={`rounded-full px-3 py-1.5 font-mono text-[11px] transition ${
                        selected
                          ? "bg-[#f23838] text-white"
                          : "bg-white/[0.05] text-stone-300 hover:bg-white/[0.12] hover:text-white"
                      }`}
                    >
                      {t(tab.label)}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0a0b0a] px-4 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="hidden gap-1.5 sm:inline-flex" aria-hidden>
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </span>
                  <code className="truncate rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-stone-300">
                    {activeVoiceTab.src}
                  </code>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setVoiceReload((n) => n + 1)}
                    className="rounded-md border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-stone-300 transition hover:border-white/35 hover:text-white"
                  >
                    {zh ? "刷新" : "Reload"}
                  </button>
                  <a
                    href={activeVoiceTab.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-[#f23838]/60 bg-[#f23838]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#f5f3ef] transition hover:bg-[#f23838] hover:text-white"
                  >
                    {zh ? "新窗口全屏 ↗" : "Fullscreen ↗"}
                  </a>
                </div>
              </div>

              <div className="border-b border-white/10 bg-[#0e0f0e] px-4 py-2 font-mono text-[11px] text-stone-400">
                {t(activeVoiceTab.hint)}
              </div>

              <div className="w-full bg-[#151515]">
                <iframe
                  key={`${activeVoiceTab.id}-${voiceReload}`}
                  src={activeVoiceTab.src}
                  title={`LUM Voice Workbench — ${t(activeVoiceTab.label)}`}
                  loading="lazy"
                  className="h-[760px] w-full border-0 sm:h-[820px]"
                />
              </div>
            </div>
          </section>

          {/* 03: AI Character Design + Live 2.5D Motion Rig + Playable Yuanmingyuan 3D World */}
          <section className="space-y-16">
            <div className="space-y-1">
              <p className="font-display text-4xl font-light tracking-tight text-[#f23838]/90 sm:text-5xl">
                03
              </p>
              <h2 className="font-display text-2xl font-normal tracking-tight text-[#f5f3ef] sm:text-3xl">
                {zh
                  ? "AI 角色造型、2.5D 互动动作台与圆明园 3D 探索场景"
                  : "AI Companion Styling, Interactive 2.5D Rig & Playable 3D World"}
              </h2>
            </div>

            {/* Row A: BUDI 3D Character Design Sheet */}
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <figure className="group space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setZoomed(true)}
                    className="relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/12 bg-[#f6f4ef] p-2 text-left transition hover:border-white/30"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={CHARACTER_SHEET.src}
                      alt={t(CHARACTER_SHEET.alt)}
                      loading="lazy"
                      className="h-auto w-full rounded-lg object-contain"
                    />
                    <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-black/75 px-2.5 py-0.5 font-mono text-[10px] text-stone-200 opacity-0 transition group-hover:opacity-100">
                      {zh ? "点击放大 ↗" : "Zoom ↗"}
                    </span>
                  </button>
                  <figcaption className="px-1 font-mono text-[11px] leading-relaxed text-stone-400">
                    {t(CHARACTER_SHEET.caption)}
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-5">
                <ul className="space-y-6">
                  <li className="relative pl-5 text-[15px] leading-relaxed text-[#bcb9b2]">
                    <span
                      aria-hidden
                      className="absolute top-[0.58em] left-0 h-1.5 w-1.5 rounded-full bg-[#f23838]"
                    />
                    <span className="font-medium text-[#f5f3ef] underline decoration-[#f23838]/75 decoration-1 underline-offset-4">
                      {zh
                        ? "把出行基因转化为有辨识度的 AI 造型："
                        : "Translating mobility DNA into tactile 3D character form."}
                    </span>{" "}
                    {zh
                      ? "从观光车的轮毂与观景风挡提炼出轻量环形顶饰、轮毂灵感侧置耳机与轻烟透面罩（Visor），搭配简洁暖橙眼灯表达待机、开心、好奇、思考与灵感状态。"
                      : "Distills shuttle wheel geometry into lightweight top crown rings and side ear modules paired with a smoked translucent visor and warm LED eyes across 5 core expressions."}
                  </li>
                  <li className="relative pl-5 text-[15px] leading-relaxed text-[#bcb9b2]">
                    <span
                      aria-hidden
                      className="absolute top-[0.58em] left-0 h-1.5 w-1.5 rounded-full bg-[#f23838]"
                    />
                    <span className="font-medium text-[#f5f3ef] underline decoration-[#f23838]/75 decoration-1 underline-offset-4">
                      {zh
                        ? "三视图结构拆解直通前端工程："
                        : "Structured three-views & crown assembly specs."}
                    </span>{" "}
                    {zh
                      ? "输出正/侧/后三视图与顶部冠座装配拆解，直接衔接后续 3D 建模材质检查及下方可实时触发的 2.5D 角色动作状态工程。"
                      : "Delivered clean front/side/back turnarounds and crown assembly schematics feeding straight into 3D modeling and the interactive 2.5D rig below."}
                  </li>
                </ul>
              </div>
            </div>

            {/* Row B: Interactive 2.5D Character Motion Playground */}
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
                        ? "可实时点击互动的 2.5D 动作引擎（V0.21120）："
                        : "Interactive 2.5D Motion Playground (V0.21120)."}
                    </span>{" "}
                    {zh
                      ? "在这个 2.5D 角色动作测试台中，点击 BUDI 或下方控制按钮，可触发 Melt（融化）、Startled（惊吓）、Jump（跃起）以及 Start / Complete / Cancel / Fail Thinking 状态流转。"
                      : "Use the 2.5D Motion Rig to test BUDI’s movements. Click BUDI or use the controls to trigger Melt, Startled and Jump, or try the Start / Complete / Cancel / Fail Thinking transitions."}
                  </li>
                  <li className="relative pl-5 text-[15px] leading-relaxed text-[#bcb9b2]">
                    <span
                      aria-hidden
                      className="absolute top-[0.58em] left-0 h-1.5 w-1.5 rounded-full bg-[#f23838]"
                    />
                    <span className="font-medium text-[#f5f3ef] underline decoration-[#f23838]/75 decoration-1 underline-offset-4">
                      {zh
                        ? "精准像素命中与状态防抖隔离："
                        : "Shape-accurate hit testing & deterministic motion states."}
                    </span>{" "}
                    {zh
                      ? "剥离透明区域误触，保留 2.5D Jump 视图切换与 Antenna V2 天线物理摆动，所有动效切换均在车机 7px 拖拽防误判与旧事件隔离下运行。"
                      : "Restricts pointer hits to visible character geometry and switches cleanly between SVG deformation layers and Antenna V2 spring physics."}
                  </li>
                </ul>
              </div>

              <div className="lg:order-2 lg:col-span-7">
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0d0e0d] shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0a0b0a] px-4 py-2.5">
                    <code className="font-mono text-[11px] text-stone-300">
                      BUDI Character Rig V0.21120 · Live Action Sandbox
                    </code>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setCharReload((n) => n + 1)}
                        className="rounded-md border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-stone-300 transition hover:border-white/35 hover:text-white"
                      >
                        {zh ? "重置" : "Reset"}
                      </button>
                      <a
                        href="/demos/budi-character.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-md border border-[#f23838]/60 bg-[#f23838]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#f5f3ef] transition hover:bg-[#f23838] hover:text-white"
                      >
                        {zh ? "新窗口 ↗" : "New Tab ↗"}
                      </a>
                    </div>
                  </div>
                  <div className="w-full bg-white">
                    <iframe
                      key={charReload}
                      src="/demos/budi-character.html"
                      title="BUDI Interactive 2.5D Character Motion Sandbox"
                      loading="lazy"
                      className="h-[520px] w-full border-0 sm:h-[560px]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Row C: Playable Three.js Yuanmingyuan 3D Exploration Game */}
            <div ref={ymSectionRef} className="space-y-6 scroll-mt-10">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#f23838]">
                    {zh
                      ? "Three.js / WebGL2 实景导览原型"
                      : "Playable Three.js / WebGL2 Spatial Scene"}
                  </p>
                  <h3 className="font-display text-xl font-normal text-[#f5f3ef] sm:text-2xl">
                    {zh
                      ? "圆明园大水法 3D 漫游游戏场景（键盘 WASD 可试玩）"
                      : "Yuanmingyuan 3D Exploration Scene (Interactive WASD / Wheel)"}
                  </h3>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-[#bcb9b2]">
                  {zh
                    ? "点击下方 3D 画面激活控制后，按键盘 W / A / S / D 或方向键沿大水法石径漫游，滚轮缩放视角——LUM 会沿你走过的轨迹持续跟随。"
                    : "Click inside the 3D scene and use W / A / S / D or arrow keys to explore Dashuifa ruins while LUM follows smoothly along your trail."}
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0d0e0d] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0a0b0a] px-4 py-2.5">
                  <code className="font-mono text-[11px] text-stone-300">
                    lum-yuanmingyuan · Three.js WebGL2 · WASD Move · Wheel Zoom
                  </code>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setYmReload((n) => n + 1)}
                      className="rounded-md border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-stone-300 transition hover:border-white/35 hover:text-white"
                    >
                      {zh ? "重载场景" : "Reload Scene"}
                    </button>
                    <a
                      href="/demos/lum-yuanmingyuan/index.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md border border-[#f23838]/60 bg-[#f23838]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#f5f3ef] transition hover:bg-[#f23838] hover:text-white"
                    >
                      {zh ? "全屏试玩 ↗" : "Play Fullscreen ↗"}
                    </a>
                  </div>
                </div>

                <div className="aspect-[16/10] w-full bg-[#e7e9de]">
                  <iframe
                    key={ymReload}
                    src="/demos/lum-yuanmingyuan/index.html"
                    title="LUM Yuanmingyuan 3D Three.js Exploration Scene"
                    loading="lazy"
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Final Outcome */}
          <section className="space-y-8 border-t border-white/15 pt-16">
            <div className="text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#f23838]">
                BUDI · Internship Project
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal tracking-tight text-[#f5f3ef] sm:text-4xl">
                {zh ? "交互原型与设计工具" : "Interactive Prototypes & Design Tools"}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  code: "DELIVERABLE 01",
                  title: {
                    en: "BUDI-HMI-Demo",
                    zh: "车机 HMI 离线演示系统",
                  },
                  desc: {
                    en: "2048×1280 self-contained cockpit UI with PTT onboarding, simulated routes & draggable 2.5D rig.",
                    zh: "2048×1280 全自包含车机交互原型，涵盖三步引导、模拟路线与多态动效。",
                  },
                },
                {
                  code: "DELIVERABLE 02",
                  title: {
                    en: "LUM Voice Director & Lab",
                    zh: "AI 语音与发音纠正工作台",
                  },
                  desc: {
                    en: "Pronunciation override, Base Voice screening, P4.75 LED expression lab & 56 passing tests.",
                    zh: "发音纠正、Base Voice 筛选、P4.75 LED 表情实验室与 56 项自动化测试。",
                  },
                },
                {
                  code: "DELIVERABLE 03",
                  title: {
                    en: "BUDI Character & 2.5D Rig",
                    zh: "AI 造型与 2.5D 交互动作工程",
                  },
                  desc: {
                    en: "BUDI 3D turnarounds, crown assembly specs & interactive V0.21120 Melt/Jump/Thinking rig.",
                    zh: "BUDI 角色三视图、冠座拆解规范与独立可交互 V0.21120 多态动作引擎。",
                  },
                },
                {
                  code: "DELIVERABLE 04",
                  title: {
                    en: "Yuanmingyuan 3D Sandbox",
                    zh: "圆明园 Three.js 漫游沙盘",
                  },
                  desc: {
                    en: "Playable WebGL2 Dashuifa ruins world with LUM trail-following & waypoint timing calibration.",
                    zh: "可试玩的 WebGL2 大水法遗址 3D 场景，实现 LUM 跟随轨迹与播报节奏验证。",
                  },
                },
              ].map((item) => (
                <div
                  key={item.code}
                  className="rounded-xl border border-white/12 bg-[#0d0e0d] p-4"
                >
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#f23838]">
                    {item.code}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#f5f3ef]">
                    {t(item.title)}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-400">
                    {t(item.desc)}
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
            href="/work/robotaxi-rain-mode"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-300 underline decoration-[#f23838]/60 underline-offset-4 transition hover:text-[#f5f3ef]"
          >
            {zh
              ? "下一作品 · Changan Robotaxi 雨天交互 →"
              : "Next · Autonomous Robotaxi Rain-Mode →"}
          </Link>
        </div>
      </article>

      {/* Lightbox */}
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
              src={CHARACTER_SHEET.src}
              alt={t(CHARACTER_SHEET.alt)}
              className="max-h-[75vh] w-auto object-contain"
            />
          </div>
          <p className="mt-3 max-w-3xl text-center font-mono text-xs text-stone-300">
            {t(CHARACTER_SHEET.caption)}
          </p>
        </div>
      )}
    </div>
  );
}
