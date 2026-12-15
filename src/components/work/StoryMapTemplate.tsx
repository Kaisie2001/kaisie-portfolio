"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Lang } from "@/lib/projectsCatalog";

export interface StoryMapStat {
  value: string;
  label: Record<Lang, string>;
}

export interface StoryMapVerdict {
  prompt: Record<Lang, string>;
  outcome: Record<Lang, string>;
  tone?: "accent" | "sky" | "neutral";
}

export interface StoryMapSlide {
  id: string;
  badge: Record<Lang, string>;
  heading: Record<Lang, string>;
  narrative: readonly Record<Lang, string>[];
  verdicts?: readonly StoryMapVerdict[];
  caption: Record<Lang, string>;
  media: {
    src: string;
    alt: Record<Lang, string>;
    lightMat?: boolean;
  };
}

export interface StoryMapSwipeBlock {
  id: string;
  badge: Record<Lang, string>;
  heading: Record<Lang, string>;
  description: Record<Lang, string>;
  interactiveHint: Record<Lang, string>;
  leftLabel: Record<Lang, string>;
  rightLabel: Record<Lang, string>;
  leftSrc: string;
  leftAlt: Record<Lang, string>;
  rightSrc: string;
  rightAlt: Record<Lang, string>;
  lightMat?: boolean;
}

export interface StoryMapChapter {
  id: string;
  number: string;
  title: Record<Lang, string>;
  subtitle?: Record<Lang, string>;
  sidecarSlides: readonly StoryMapSlide[];
  swipe?: StoryMapSwipeBlock;
  wideFigure?: {
    badge?: Record<Lang, string>;
    title?: Record<Lang, string>;
    src: string;
    alt: Record<Lang, string>;
    caption: Record<Lang, string>;
    lightMat?: boolean;
  };
}

export interface StoryMapConclusion {
  number: string;
  heading: Record<Lang, string>;
  media?: {
    src: string;
    alt: Record<Lang, string>;
    caption?: Record<Lang, string>;
    lightMat?: boolean;
  };
  takeaways: readonly {
    title: Record<Lang, string>;
    body: Record<Lang, string>;
  }[];
}

export interface StoryMapSector {
  id: string;
  badge: Record<Lang, string>;
  label: Record<Lang, string>;
  meta?: Record<Lang, string>;
  summary?: Record<Lang, string>;
  chapters: readonly StoryMapChapter[];
  conclusion?: StoryMapConclusion | null;
}

export interface StoryMapContent {
  number: string;
  year: string;
  domain: Record<Lang, string>;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  role: Record<Lang, string>;
  methods: string;
  outcome: Record<Lang, string>;
  coverMedia: {
    src: string;
    alt: Record<Lang, string>;
    lightMat?: boolean;
    fit?: "cover" | "contain";
  };
  actions?: readonly {
    label: Record<Lang, string>;
    href: string;
    external?: boolean;
    primary?: boolean;
  }[];
  executiveSummary: {
    heading: Record<Lang, string>;
    paragraphs: readonly Record<Lang, string>[];
    stats: readonly StoryMapStat[];
    sideMedia?: {
      src: string;
      alt: Record<Lang, string>;
      caption: Record<Lang, string>;
      lightMat?: boolean;
    };
  };
  chapters: readonly StoryMapChapter[];
  sectors?: readonly StoryMapSector[];
  conclusion?: StoryMapConclusion | null;
  references?: readonly string[];
}

function SkyBadge({ text }: { text: string }) {
  return (
    <span className="inline-block rounded-[2px] bg-[#b3dbff] px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.06em] text-[#050505]">
      {text}
    </span>
  );
}

function VerdictRow({
  verdict,
  lang,
}: {
  verdict: StoryMapVerdict;
  lang: Lang;
}) {
  const toneClass =
    verdict.tone === "sky"
      ? "text-[#8ecaff]"
      : verdict.tone === "neutral"
        ? "text-[#f5f3ef]"
        : "text-[#ff6b4a]";

  return (
    <div className="flex items-baseline gap-2 font-mono text-[12px] leading-relaxed">
      <span className="shrink-0 text-stone-300">{verdict.prompt[lang]}</span>
      <span
        className="min-w-[18px] flex-1 border-b border-dotted border-white/25"
        aria-hidden="true"
      />
      <span className={`shrink-0 font-bold tracking-[0.04em] ${toneClass}`}>
        {verdict.outcome[lang]}
      </span>
    </div>
  );
}

function DockedSidecar({
  chapter,
  lang,
}: {
  chapter: StoryMapChapter;
  lang: Lang;
}) {
  const zh = lang === "zh";
  const slides = chapter.sidecarSlides;
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setActiveIndex(0);
  }, [chapter.id]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;
        for (const entry of entries) {
          const idx = Number(entry.target.getAttribute("data-slide-idx"));
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestIdx = idx;
          }
        }
        if (bestIdx >= 0) {
          setActiveIndex(bestIdx);
        }
      },
      {
        rootMargin: "-28% 0px -38% 0px",
        threshold: [0.2, 0.5, 0.8],
      },
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [slides.length]);

  const activeSlide = slides[activeIndex] ?? slides[0];

  const jumpToSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, idx));
    setActiveIndex(clamped);
    cardRefs.current[clamped]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-10">
      {/* Left Docked Narrative Column */}
      <div className="space-y-6 lg:space-y-8">
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              data-slide-idx={idx}
              onClick={() => setActiveIndex(idx)}
              className={[
                "cursor-pointer rounded-xl border p-6 transition-all duration-300",
                isActive
                  ? "border-[#b3dbff]/65 bg-[#0c0d0f] shadow-[0_0_0_1px_rgba(179,219,255,0.18)]"
                  : "border-white/12 bg-[#070708] opacity-75 hover:border-white/25 hover:opacity-100",
              ].join(" ")}
            >
              <div className="flex items-center justify-between gap-3">
                <SkyBadge text={slide.badge[lang]} />
                <span className="font-mono text-[11px] tracking-[0.16em] text-stone-400">
                  {String(idx + 1).padStart(2, "0")} /{" "}
                  {String(slides.length).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl">
                {slide.heading[lang]}
              </h3>

              <div className="mt-3 space-y-2.5 font-mono text-[12.5px] leading-[1.75] text-[#d6d3cd]">
                {slide.narrative.map((para, pIdx) => (
                  <p key={pIdx}>{para[lang]}</p>
                ))}
              </div>

              {slide.verdicts && slide.verdicts.length > 0 ? (
                <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3.5">
                  {slide.verdicts.map((v, vIdx) => (
                    <VerdictRow key={vIdx} verdict={v} lang={lang} />
                  ))}
                </div>
              ) : null}

              <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] leading-relaxed text-[#8ecaff]">
                ▶ {slide.caption[lang]}
              </p>

              {/* Inline mobile figure so narrow screens don't wait for sticky right */}
              <div className="mt-4 overflow-hidden rounded-lg border border-white/12 bg-[#111211] p-2 lg:hidden">
                <div
                  className={
                    slide.media.lightMat !== false
                      ? "overflow-hidden rounded bg-[#f5f3ee] p-1.5"
                      : "overflow-hidden rounded bg-[#0d0e0d]"
                  }
                >
                  <img
                    src={slide.media.src}
                    alt={slide.media.alt[lang]}
                    className="w-full object-contain"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Right Sticky Presentation Stage (Desktop) */}
      <div className="hidden lg:sticky lg:top-20 lg:block">
        <div className="overflow-hidden rounded-xl border border-white/15 bg-[#0a0b0c] p-3 shadow-2xl">
          <div className="mb-2.5 flex items-center justify-between gap-4 px-1">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-stone-400">
              <span className="inline-block h-2 w-2 rounded-full bg-[#b3dbff]" />
              <span>{activeSlide.badge[lang]}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => jumpToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                className="rounded border border-white/15 px-2 py-0.5 font-mono text-[10px] text-stone-300 transition hover:border-white/45 disabled:opacity-35"
              >
                ←
              </button>
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => jumpToSlide(idx)}
                  className={[
                    "h-2 rounded-full transition-all",
                    idx === activeIndex
                      ? "w-6 bg-[#b3dbff]"
                      : "w-2 bg-white/25 hover:bg-white/50",
                  ].join(" ")}
                />
              ))}
              <button
                type="button"
                onClick={() => jumpToSlide(activeIndex + 1)}
                disabled={activeIndex === slides.length - 1}
                className="rounded border border-white/15 px-2 py-0.5 font-mono text-[10px] text-stone-300 transition hover:border-white/45 disabled:opacity-35"
              >
                →
              </button>
            </div>
          </div>

          <div
            className={[
              "relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-lg transition-all duration-300",
              activeSlide.media.lightMat !== false
                ? "bg-[#f5f3ee] p-3"
                : "bg-[#0e0f10] p-1",
            ].join(" ")}
          >
            <img
              key={activeSlide.media.src}
              src={activeSlide.media.src}
              alt={activeSlide.media.alt[lang]}
              className="max-h-[62vh] w-full rounded object-contain transition-opacity duration-300"
            />
          </div>

          <div className="mt-3 flex items-baseline justify-between gap-4 px-1">
            <p className="font-mono text-[11.5px] leading-relaxed text-stone-300">
              ▶ {activeSlide.caption[lang]}
            </p>
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-stone-500">
              {zh ? "页次" : "SLIDE"} {activeIndex + 1}/{slides.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SwipeComparisonBlock({
  swipe,
  lang,
}: {
  swipe: StoryMapSwipeBlock;
  lang: Lang;
}) {
  const [pos, setPos] = useState(50);

  return (
    <div className="mt-12 rounded-xl border border-white/15 bg-[#090a0b] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <SkyBadge text={swipe.badge[lang]} />
          <h3 className="mt-3 text-xl font-semibold text-white">
            {swipe.heading[lang]}
          </h3>
          <p className="mt-1.5 max-w-3xl font-mono text-[12.5px] leading-relaxed text-[#bcb9b2]">
            {swipe.description[lang]}
          </p>
          <p className="mt-2 font-mono text-[11px] font-bold italic text-[#ff6b4a]">
            🕹️ {swipe.interactiveHint[lang]}
          </p>
        </div>
      </div>

      <div className="relative mt-5 overflow-hidden rounded-lg border border-white/15 bg-[#f5f3ee] select-none">
        {/* Base Right Layer */}
        <img
          src={swipe.rightSrc}
          alt={swipe.rightAlt[lang]}
          className="block w-full object-contain"
        />

        {/* Clipped Left Layer */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <img
            src={swipe.leftSrc}
            alt={swipe.leftAlt[lang]}
            className="block h-full w-full object-contain"
          />
        </div>

        {/* Vertical Divider & Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#050505] shadow-[0_0_0_1px_rgba(255,255,255,0.85)]"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80 bg-[#050505] px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-white shadow-lg">
            ◄ ►
          </div>
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-3 top-3 rounded bg-black/80 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.08em] text-[#b3dbff]">
          {swipe.leftLabel[lang]}
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded bg-black/80 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.08em] text-[#ff937b]">
          {swipe.rightLabel[lang]}
        </span>

        {/* Accessible Range Scrubber */}
        <input
          type="range"
          min={5}
          max={95}
          value={pos}
          aria-label="Compare left and right map layers"
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
}

export function StoryMapTemplate({ content }: { content: StoryMapContent }) {
  const { lang } = useLanguage();
  const zh = lang === "zh";
  const sectors = content.sectors;
  const [activeSectorId, setActiveSectorId] = useState<string>(
    sectors?.[0]?.id ?? "",
  );
  const sectorBarRef = useRef<HTMLDivElement | null>(null);

  const activeSectorIndex =
    sectors && sectors.length > 0
      ? Math.max(
          0,
          sectors.findIndex((s) => s.id === activeSectorId),
        )
      : -1;
  const activeSector =
    sectors && activeSectorIndex >= 0 ? sectors[activeSectorIndex] : undefined;
  const displayedChapters = activeSector
    ? activeSector.chapters
    : content.chapters;
  const displayedConclusion = activeSector
    ? (activeSector.conclusion ?? null)
    : (content.conclusion ?? null);

  const selectSector = (id: string, scrollIntoView = false) => {
    setActiveSectorId(id);
    if (scrollIntoView) {
      sectorBarRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div
      data-dark-work-page="true"
      className="min-h-0 flex-1 overflow-y-auto bg-[#000000] text-[#f5f3ef]"
    >
      {/* Sticky StoryMaps Header Bar */}
      <div className="sticky top-0 z-30 border-b border-white/15 bg-black/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3">
          <div className="flex min-w-0 items-center gap-4">
            <Link
              href="/#gallery"
              className="shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-stone-400 transition hover:text-[#b3dbff]"
            >
              ← {zh ? "返回作品墙" : "Works"}
            </Link>
            <span className="text-white/20" aria-hidden="true">
              |
            </span>
            <p className="truncate font-mono text-[11px] tracking-[0.06em] text-stone-200">
              {content.title[lang]}
            </p>
          </div>

          <nav
            aria-label="StoryMap Chapters"
            className="hidden items-center gap-2 sm:flex"
          >
            <a
              href="#exec-summary"
              className="rounded px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-stone-400 transition hover:bg-white/10 hover:text-white"
            >
              {zh ? "摘要" : "Summary"}
            </a>
            {displayedChapters.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className="rounded px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-stone-400 transition hover:bg-white/10 hover:text-[#b3dbff]"
              >
                {ch.number}
              </a>
            ))}
            {displayedConclusion ? (
              <a
                href="#story-conclusion"
                className="rounded px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-stone-400 transition hover:bg-white/10 hover:text-white"
              >
                {displayedConclusion.number}
              </a>
            ) : null}
          </nav>
        </div>
      </div>

      <article
        className="mx-auto max-w-6xl px-6 pb-20 pt-10 sm:pt-14"
        lang={zh ? "zh-CN" : "en"}
      >
        {/* 50/50 Split Cover Hero */}
        <header className="grid items-stretch gap-8 border-b border-white/15 pb-12 lg:grid-cols-2 lg:gap-10">
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#f23838]">
                  PROJECT {content.number}
                </span>
                <span className="text-white/25">·</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone-400">
                  {content.year}
                </span>
                <span className="text-white/25">·</span>
                <SkyBadge text={content.domain[lang]} />
              </div>

              <h1 className="mt-5 font-display text-3xl font-normal tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
                {content.title[lang]}
              </h1>

              <p className="mt-4 font-mono text-[13px] leading-[1.75] text-[#bcb9b2] sm:text-sm">
                {content.subtitle[lang]}
              </p>

              {content.actions && content.actions.length > 0 ? (
                <div className="mt-7 flex flex-wrap gap-3">
                  {content.actions.map((action) =>
                    action.external ? (
                      <a
                        key={action.href}
                        href={action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          action.primary
                            ? "inline-flex items-center gap-2 rounded-sm bg-[#b3dbff] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#050505] transition hover:bg-white"
                            : "inline-flex items-center gap-2 rounded-sm border border-white/25 bg-white/[0.04] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition hover:border-[#b3dbff]"
                        }
                      >
                        {action.label[lang]} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <Link
                        key={action.href}
                        href={action.href}
                        className={
                          action.primary
                            ? "inline-flex items-center gap-2 rounded-sm bg-[#b3dbff] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#050505] transition hover:bg-white"
                            : "inline-flex items-center gap-2 rounded-sm border border-white/25 bg-white/[0.04] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition hover:border-[#b3dbff]"
                        }
                      >
                        {action.label[lang]} <span aria-hidden="true">→</span>
                      </Link>
                    ),
                  )}
                </div>
              ) : null}
            </div>

            <dl className="mt-8 grid gap-4 border-t border-white/15 pt-5 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-400">
                  {zh ? "角色" : "Role"}
                </dt>
                <dd className="mt-1 font-mono text-[12px] leading-snug text-white">
                  {content.role[lang]}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-400">
                  {zh ? "方法与工具" : "Methods"}
                </dt>
                <dd className="mt-1 font-mono text-[11.5px] leading-relaxed text-[#bcb9b2]">
                  {content.methods}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-400">
                  {zh ? "核心成果" : "Outcome"}
                </dt>
                <dd className="mt-1 font-mono text-[12px] leading-snug text-[#b3dbff]">
                  {content.outcome[lang]}
                </dd>
              </div>
            </dl>
          </div>

          <div
            className={[
              "flex items-center justify-center overflow-hidden rounded-xl border border-white/15 p-3",
              content.coverMedia.lightMat !== false
                ? "bg-[#f5f3ee]"
                : "bg-[#0d0e10]",
            ].join(" ")}
          >
            <img
              src={content.coverMedia.src}
              alt={content.coverMedia.alt[lang]}
              className={
                content.coverMedia.fit === "cover"
                  ? "h-full max-h-[520px] w-full rounded object-cover"
                  : "max-h-[520px] w-full rounded object-contain"
              }
            />
          </div>
        </header>

        {/* Executive Summary Split */}
        <section
          id="exec-summary"
          className="scroll-mt-20 border-b border-white/15 py-14"
        >
          <div
            className={
              content.executiveSummary.sideMedia
                ? "grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]"
                : "max-w-4xl"
            }
          >
            <div>
              <SkyBadge text={zh ? "核心概览" : "Executive Summary"} />
              <h2 className="mt-4 font-display text-2xl font-normal text-white sm:text-3xl">
                {content.executiveSummary.heading[lang]}
              </h2>
              <div className="mt-4 space-y-3 font-mono text-[13px] leading-[1.8] text-[#d6d3cd]">
                {content.executiveSummary.paragraphs.map((p, idx) => (
                  <p key={idx}>{p[lang]}</p>
                ))}
              </div>

              <div
                className="my-6 border-t border-dashed border-white/25"
                aria-hidden="true"
              />

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {content.executiveSummary.stats.map((stat) => (
                  <div
                    key={stat.value}
                    className="rounded-lg border border-white/12 bg-white/[0.03] px-3.5 py-3"
                  >
                    <p className="font-mono text-xl font-bold text-[#b3dbff] sm:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-mono text-[11px] leading-snug text-stone-400">
                      {stat.label[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {content.executiveSummary.sideMedia ? (
              <figure className="overflow-hidden rounded-xl border border-white/15 bg-[#0a0b0c] p-3">
                <div
                  className={
                    content.executiveSummary.sideMedia.lightMat !== false
                      ? "overflow-hidden rounded-lg bg-[#f5f3ee] p-2"
                      : "overflow-hidden rounded-lg bg-[#0d0e0d]"
                  }
                >
                  <img
                    src={content.executiveSummary.sideMedia.src}
                    alt={content.executiveSummary.sideMedia.alt[lang]}
                    className="w-full rounded object-contain"
                  />
                </div>
                <figcaption className="px-1 pt-3 font-mono text-[11.5px] leading-relaxed text-stone-400">
                  ▶ {content.executiveSummary.sideMedia.caption[lang]}
                </figcaption>
              </figure>
            ) : null}
          </div>
        </section>

        {/* Optional Project Sector Switcher (for multi-project design collections) */}
        {sectors && sectors.length > 0 && activeSector ? (
          <section
            id="sector-switcher"
            ref={sectorBarRef}
            className="scroll-mt-16 border-b border-white/15 py-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <SkyBadge text={zh ? "设计分板块" : "Design Tracks"} />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone-400">
                  {zh
                    ? "点击下方板块独立展开对应设计叙事，避免多项目混排"
                    : "Select a design module below for a dedicated project narrative"}
                </span>
              </div>
              <span className="font-mono text-[11px] tracking-[0.16em] text-stone-500">
                {String(activeSectorIndex + 1).padStart(2, "0")} /{" "}
                {String(sectors.length).padStart(2, "0")}
              </span>
            </div>

            <div
              role="tablist"
              aria-label={zh ? "设计项目分板块" : "Design Project Tracks"}
              className={`mt-5 grid gap-3 ${
                sectors.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
              }`}
            >
              {sectors.map((sector) => {
                const isSelected = sector.id === activeSector.id;
                return (
                  <button
                    key={sector.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => selectSector(sector.id, false)}
                    className={[
                      "group rounded-xl border p-4 text-left transition-all",
                      isSelected
                        ? "border-[#b3dbff]/75 bg-[#b3dbff]/[0.08] shadow-[0_0_0_1px_rgba(179,219,255,0.2)]"
                        : "border-white/12 bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.04]",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={[
                          "rounded-[2px] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em]",
                          isSelected
                            ? "bg-[#b3dbff] text-[#050505]"
                            : "bg-white/10 text-stone-300",
                        ].join(" ")}
                      >
                        {sector.badge[lang]}
                      </span>
                      {sector.meta ? (
                        <span className="font-mono text-[10px] tracking-[0.12em] text-stone-400">
                          {sector.meta[lang]}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-3 text-base font-semibold leading-snug text-white">
                      {sector.label[lang]}
                    </h3>
                    {sector.summary ? (
                      <p className="mt-1.5 font-mono text-[11.5px] leading-relaxed text-stone-400">
                        {sector.summary[lang]}
                      </p>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </section>
        ) : null}

        {/* StoryMap Chapters (Docked Sidecar + Interactive Swipe + Wide Figure) */}
        {displayedChapters.map((chapter) => (
          <section
            key={`${activeSector?.id ?? "all"}-${chapter.id}`}
            id={chapter.id}
            className="scroll-mt-20 border-b border-white/15 py-16"
          >
            <div className="flex flex-wrap items-baseline gap-4">
              <span className="font-mono text-2xl font-bold text-[#b3dbff] sm:text-3xl">
                {chapter.number}
              </span>
              <h2 className="font-display text-2xl font-normal tracking-tight text-white sm:text-3xl">
                {chapter.title[lang]}
              </h2>
            </div>
            {chapter.subtitle ? (
              <p className="mt-2 max-w-3xl font-mono text-[13px] leading-relaxed text-stone-400">
                {chapter.subtitle[lang]}
              </p>
            ) : null}

            <DockedSidecar chapter={chapter} lang={lang} />

            {chapter.swipe ? (
              <SwipeComparisonBlock swipe={chapter.swipe} lang={lang} />
            ) : null}

            {chapter.wideFigure ? (
              <figure className="mt-12 overflow-hidden rounded-xl border border-white/15 bg-[#0a0b0c] p-4">
                {chapter.wideFigure.badge || chapter.wideFigure.title ? (
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    {chapter.wideFigure.badge ? (
                      <SkyBadge text={chapter.wideFigure.badge[lang]} />
                    ) : null}
                    {chapter.wideFigure.title ? (
                      <h3 className="text-lg font-semibold text-white">
                        {chapter.wideFigure.title[lang]}
                      </h3>
                    ) : null}
                  </div>
                ) : null}
                <div
                  className={
                    chapter.wideFigure.lightMat !== false
                      ? "overflow-hidden rounded-lg bg-[#f5f3ee] p-3"
                      : "overflow-hidden rounded-lg bg-[#0d0e0d]"
                  }
                >
                  <img
                    src={chapter.wideFigure.src}
                    alt={chapter.wideFigure.alt[lang]}
                    className="w-full rounded object-contain"
                  />
                </div>
                <figcaption className="px-1 pt-3 font-mono text-[11.5px] leading-relaxed text-stone-400">
                  ▶ {chapter.wideFigure.caption[lang]}
                </figcaption>
              </figure>
            ) : null}
          </section>
        ))}

        {/* Bottom Prev / Next Sector Pagination */}
        {sectors && sectors.length > 1 && activeSector ? (
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 py-8">
            <button
              type="button"
              disabled={activeSectorIndex <= 0}
              onClick={() =>
                selectSector(sectors[activeSectorIndex - 1].id, true)
              }
              className="rounded-sm border border-white/20 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-stone-200 transition hover:border-[#b3dbff] hover:text-[#b3dbff] disabled:cursor-not-allowed disabled:opacity-30"
            >
              ←{" "}
              {activeSectorIndex > 0
                ? sectors[activeSectorIndex - 1].badge[lang]
                : zh
                  ? "已是首板块"
                  : "First Track"}
            </button>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone-400">
              {activeSector.badge[lang]} · {activeSector.label[lang]}
            </span>
            <button
              type="button"
              disabled={activeSectorIndex >= sectors.length - 1}
              onClick={() =>
                selectSector(sectors[activeSectorIndex + 1].id, true)
              }
              className="rounded-sm border border-[#b3dbff]/50 bg-[#b3dbff]/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#b3dbff] transition hover:bg-[#b3dbff] hover:text-[#050505] disabled:cursor-not-allowed disabled:opacity-30"
            >
              {activeSectorIndex < sectors.length - 1
                ? `${zh ? "下一板块：" : "Next: "}${sectors[activeSectorIndex + 1].label[lang]}`
                : zh
                  ? "已全部浏览"
                  : "End of Tracks"}{" "}
              →
            </button>
          </div>
        ) : null}

        {/* Section Conclusion & Policy Implications */}
        {displayedConclusion ? (
          <section
            id="story-conclusion"
            className="scroll-mt-20 border-b border-white/15 py-16"
          >
            <div className="flex flex-wrap items-baseline gap-4">
              <span className="font-mono text-2xl font-bold text-[#b3dbff] sm:text-3xl">
                {displayedConclusion.number}
              </span>
              <h2 className="font-display text-2xl font-normal tracking-tight text-white sm:text-3xl">
                {displayedConclusion.heading[lang]}
              </h2>
            </div>

            <div
              className={
                displayedConclusion.media
                  ? "mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)]"
                  : "mt-10 max-w-4xl"
              }
            >
              {displayedConclusion.media ? (
                <figure className="overflow-hidden rounded-xl border border-white/15 bg-[#0a0b0c] p-3">
                  <div
                    className={
                      displayedConclusion.media.lightMat === true
                        ? "overflow-hidden rounded-lg bg-[#f5f3ee] p-2"
                        : "overflow-hidden rounded-lg bg-[#0d0e0d]"
                    }
                  >
                    <img
                      src={displayedConclusion.media.src}
                      alt={displayedConclusion.media.alt[lang]}
                      className="max-h-[480px] w-full rounded object-cover"
                    />
                  </div>
                  {displayedConclusion.media.caption ? (
                    <figcaption className="px-1 pt-3 font-mono text-[11px] leading-relaxed text-stone-400">
                      ▶ {displayedConclusion.media.caption[lang]}
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}

              <div className="space-y-6">
                {displayedConclusion.takeaways.map((item, idx) => (
                  <div
                    key={idx}
                    className="border-l-2 border-[#b3dbff]/65 pl-5"
                  >
                    <h3 className="text-lg font-semibold text-white">
                      {item.title[lang]}
                    </h3>
                    <p className="mt-2 font-mono text-[12.5px] leading-[1.8] text-[#d6d3cd]">
                      {item.body[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {content.references && content.references.length > 0 ? (
          <section className="py-12">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-stone-400">
              {zh ? "参考文献与数据来源" : "References & Data Sources"}
            </h2>
            <ul className="mt-5 space-y-2.5 font-mono text-[12px] leading-relaxed text-stone-400">
              {content.references.map((ref) => (
                <li key={ref}>{ref}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <footer className="mt-10 border-t border-white/12 pt-8">
          <Link
            href="/#gallery"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400 underline decoration-white/25 underline-offset-4 transition hover:text-[#b3dbff] hover:decoration-[#b3dbff]"
          >
            ← {zh ? "返回精选作品墙" : "Back to Selected Works"}
          </Link>
        </footer>
      </article>
    </div>
  );
}
