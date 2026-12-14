"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export type LocaleText = {
  en: string;
  zh: string;
};

export type HighlightBullet = {
  lead: LocaleText;
  body: LocaleText;
};

export type FlowFigure = {
  src: string;
  alt: LocaleText;
  caption: LocaleText;
  dark?: boolean;
};

export type OlsRow = {
  dimension: LocaleText;
  indicator: LocaleText;
  coef: number;
  sig?: "*" | "**" | "***";
};

export type OlsModelData = {
  title: LocaleText;
  stats: { label: LocaleText; value: string }[];
  rows: OlsRow[];
  note: LocaleText;
};

export type FlowRow = {
  layout: "visual-left" | "visual-right";
  figures?: FlowFigure[];
  olsModel?: OlsModelData;
  bullets: HighlightBullet[];
};

export type FlowSection = {
  number: string;
  title: LocaleText;
  rows: FlowRow[];
};

export type OutcomeTypologyItem = {
  type: string;
  name: LocaleText;
  share: LocaleText;
  condition: LocaleText;
  action: LocaleText;
  priority?: "high" | "medium" | "base";
};

export type ResearchFlowContent = {
  category: LocaleText;
  title: LocaleText;
  subtitle: LocaleText;
  summary: LocaleText;
  tags: string[];
  sections: FlowSection[];
  finalOutcome: {
    title: LocaleText;
    matrixTitle: LocaleText;
    matrixSubtitle: LocaleText;
    typology: OutcomeTypologyItem[];
    bullets: HighlightBullet[];
  };
  nextHref?: string;
  nextLabel?: LocaleText;
};

export function ResearchFlowTemplate({
  content,
}: {
  content: ResearchFlowContent;
}) {
  const { lang } = useLanguage();
  const zh = lang === "zh";
  const t = (pair: LocaleText) => (zh ? pair.zh : pair.en);

  const [zoomed, setZoomed] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(null);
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
        {/* Top navigation */}
        <div className="mb-10 flex items-center justify-between gap-4">
          <Link
            href="/#gallery"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400 underline decoration-white/25 underline-offset-4 transition hover:text-[#f5f3ef]"
          >
            ← {zh ? "返回精选作品" : "Selected Works"}
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f23838]">
            {t(content.category)}
          </span>
        </div>

        {/* Concise Hero Summary */}
        <header className="space-y-6 pb-12">
          <div className="space-y-2">
            <h1 className="font-display text-3xl font-normal tracking-tight text-[#f5f3ef] sm:text-5xl">
              {t(content.title)}
            </h1>
            <p className="font-mono text-xs tracking-wide text-stone-400 sm:text-sm">
              {t(content.subtitle)}
            </p>
          </div>

          <p className="max-w-3xl text-[15px] leading-relaxed text-[#c8c4bc] sm:text-[16px]">
            {t(content.summary)}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {content.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 font-mono text-[11px] tracking-wide text-stone-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Research Flow Sections */}
        <div className="space-y-20 border-t border-white/15 pt-14 sm:space-y-24 sm:pt-16">
          {content.sections.map((section) => (
            <section key={section.number} className="space-y-10">
              <div className="space-y-1">
                <p className="font-display text-4xl font-light tracking-tight text-[#f23838]/90 sm:text-5xl">
                  {section.number}
                </p>
                <h2 className="font-display text-2xl font-normal tracking-tight text-[#f5f3ef] sm:text-3xl">
                  {t(section.title)}
                </h2>
              </div>

              <div className="space-y-14 sm:space-y-16">
                {section.rows.map((row, idx) => {
                  const visualFirst = row.layout === "visual-left";

                  return (
                    <div
                      key={`${section.number}-${idx}`}
                      className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
                    >
                      {/* Visual Column: 1 or 2 stacked figures OR bespoke OLS chart table */}
                      <div
                        className={`space-y-5 lg:col-span-7 ${
                          visualFirst ? "lg:order-1" : "lg:order-2"
                        }`}
                      >
                        {row.figures?.map((fig) => {
                          const figAlt = t(fig.alt);
                          const figCaption = t(fig.caption);
                          return (
                            <figure key={fig.src} className="group space-y-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setZoomed({
                                    src: fig.src,
                                    alt: figAlt,
                                    caption: figCaption,
                                  })
                                }
                                aria-label={`${zh ? "放大查看" : "Zoom"}: ${figAlt}`}
                                className={`relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/12 text-left transition duration-300 hover:border-white/30 ${
                                  fig.dark
                                    ? "bg-[#0d0e0d] p-2"
                                    : "bg-[#f6f4ef] p-2.5 sm:p-3"
                                }`}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={fig.src}
                                  alt={figAlt}
                                  loading={section.number === "01" ? "eager" : "lazy"}
                                  className="h-auto w-full rounded-lg object-contain"
                                />
                                <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-black/75 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-stone-200 opacity-0 transition group-hover:opacity-100">
                                  {zh ? "点击放大 ↗" : "Zoom ↗"}
                                </span>
                              </button>
                              <figcaption className="px-1 font-mono text-[11px] leading-relaxed text-stone-400">
                                {figCaption}
                              </figcaption>
                            </figure>
                          );
                        })}

                        {row.olsModel && (
                          <div className="rounded-xl border border-white/12 bg-[#0d0e0d] p-5 sm:p-6">
                            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/10 pb-3.5">
                              <h3 className="font-display text-base font-normal text-[#f5f3ef] sm:text-lg">
                                {t(row.olsModel.title)}
                              </h3>
                              <div className="flex flex-wrap gap-3 font-mono text-[11px] text-stone-400">
                                {row.olsModel.stats.map((st) => (
                                  <span key={st.value + st.label.en}>
                                    {t(st.label)}{" "}
                                    <strong className="font-medium text-[#f5f3ef]">
                                      {st.value}
                                    </strong>
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="mt-4 space-y-2.5">
                              {row.olsModel.rows.map((r) => {
                                const absWidth = Math.min(
                                  100,
                                  Math.round((Math.abs(r.coef) / 0.65) * 100)
                                );
                                const isNeg = r.coef < 0;
                                const isSig = Boolean(r.sig);
                                const formatted = `${r.coef > 0 ? "+" : ""}${r.coef.toFixed(3)}${r.sig ?? ""}`;

                                return (
                                  <div
                                    key={r.indicator.en}
                                    className="grid grid-cols-12 items-center gap-2 text-xs"
                                  >
                                    <div className="col-span-6 sm:col-span-6">
                                      <p
                                        className={
                                          isSig
                                            ? "font-medium text-[#f5f3ef]"
                                            : "text-stone-400"
                                        }
                                      >
                                        {t(r.indicator)}
                                      </p>
                                      <p className="text-[10px] text-stone-500">
                                        {t(r.dimension)}
                                      </p>
                                    </div>
                                    <div className="col-span-4 flex items-center">
                                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                                        <div
                                          className={`h-full rounded-full ${
                                            !isSig
                                              ? "bg-white/20"
                                              : isNeg
                                              ? "bg-sky-400/85"
                                              : "bg-[#f23838]"
                                          }`}
                                          style={{ width: `${absWidth}%` }}
                                        />
                                      </div>
                                    </div>
                                    <div
                                      className={`col-span-2 text-right font-mono text-[11px] ${
                                        !isSig
                                          ? "text-stone-500"
                                          : isNeg
                                          ? "text-sky-300"
                                          : "text-[#f23838]"
                                      }`}
                                    >
                                      {formatted}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>

                            <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] leading-relaxed text-stone-400">
                              {t(row.olsModel.note)}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Concise Bullets Column */}
                      <div
                        className={`lg:col-span-5 ${
                          visualFirst ? "lg:order-2" : "lg:order-1"
                        }`}
                      >
                        <ul className="space-y-6">
                          {row.bullets.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="relative pl-5 text-[15px] leading-relaxed text-[#bcb9b2]"
                            >
                              <span
                                aria-hidden
                                className="absolute top-[0.58em] left-0 h-1.5 w-1.5 rounded-full bg-[#f23838]"
                              />
                              <span className="font-medium text-[#f5f3ef] underline decoration-[#f23838]/75 decoration-1 underline-offset-4">
                                {t(bullet.lead)}
                              </span>{" "}
                              <span>{t(bullet.body)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

          {/* Centered Final Outcome Section */}
          <section className="space-y-10 border-t border-white/15 pt-16">
            <div className="text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#f23838]">
                Outcome · Planning Translation
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal tracking-tight text-[#f5f3ef] sm:text-4xl">
                {t(content.finalOutcome.title)}
              </h2>
            </div>

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="rounded-xl border border-white/12 bg-[#0d0e0d] p-5 sm:p-6 lg:col-span-7">
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
                  <h3 className="font-display text-lg font-normal text-[#f5f3ef]">
                    {t(content.finalOutcome.matrixTitle)}
                  </h3>
                  <span className="font-mono text-[11px] text-stone-400">
                    {t(content.finalOutcome.matrixSubtitle)}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {content.finalOutcome.typology.map((item) => {
                    const high = item.priority === "high";
                    return (
                      <div
                        key={item.type}
                        className={`rounded-lg border p-3.5 transition ${
                          high
                            ? "border-[#f23838]/40 bg-[#f23838]/[0.06]"
                            : "border-white/10 bg-white/[0.02]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                              high ? "text-[#f23838]" : "text-stone-400"
                            }`}
                          >
                            {item.type}
                          </span>
                          <span className="font-mono text-[11px] text-stone-300">
                            {t(item.share)}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-medium text-[#f5f3ef]">
                          {t(item.name)}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-stone-400">
                          {t(item.condition)}
                        </p>
                        <p className="mt-2 border-t border-white/10 pt-2 text-xs leading-relaxed text-[#d6d2ca]">
                          → {t(item.action)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5">
                <ul className="space-y-6">
                  {content.finalOutcome.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="relative pl-5 text-[15px] leading-relaxed text-[#bcb9b2]"
                    >
                      <span
                        aria-hidden
                        className="absolute top-[0.58em] left-0 h-1.5 w-1.5 rounded-full bg-[#f23838]"
                      />
                      <span className="font-medium text-[#f5f3ef] underline decoration-[#f23838]/75 decoration-1 underline-offset-4">
                        {t(bullet.lead)}
                      </span>{" "}
                      <span>{t(bullet.body)}</span>
                    </li>
                  ))}
                </ul>
              </div>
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
          {content.nextHref && content.nextLabel && (
            <Link
              href={content.nextHref}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-300 underline decoration-[#f23838]/60 underline-offset-4 transition hover:text-[#f5f3ef]"
            >
              {t(content.nextLabel)} →
            </Link>
          )}
        </div>
      </article>

      {/* Crisp Zoom Lightbox */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomed(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={() => setZoomed(null)}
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
              src={zoomed.src}
              alt={zoomed.alt}
              className="max-h-[75vh] w-auto object-contain"
            />
          </div>
          <p className="mt-3 max-w-3xl text-center font-mono text-xs text-stone-300">
            {zoomed.caption}
          </p>
        </div>
      )}
    </div>
  );
}
