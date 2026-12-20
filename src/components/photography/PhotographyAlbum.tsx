"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { PhotographyStrip } from "./PhotographyStrip";
import { playground, sesame } from "@/lib/playground";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { PHOTOGRAPHY_COLLECTION as photos } from "@/lib/photographyCatalog";

const views = [
  { id: "all", en: "All", zh: "全部" },
  { id: "photography", en: "Photography", zh: "摄影" },
  { id: "animation", en: "Animation", zh: "动画" },
] as const;

type View = (typeof views)[number]["id"];

function MediumEntries({ lang }: { lang: "zh" | "en" }) {
  return (
    <div className="grid grid-cols-1 gap-8">
      {views.slice(1).map(item => (
        <Link key={item.id} href={`${playground.href}?view=${item.id}`} replace scroll={false}
          className="group block border-white/15 focus-visible:outline-2 focus-visible:outline-amber-400 not-first:border-t not-first:pt-8">
          <h2 className="flex items-center justify-between font-display text-3xl group-hover:text-amber-200">
            {item[lang]} <span aria-hidden="true" className="font-sans text-lg">↗</span>
          </h2>
          <div className="mx-auto grid w-full max-w-3xl items-center py-8 sm:py-10">
            {item.id === "photography" ? <PhotographyStrip /> : (
              <Image
                unoptimized
                src="/sesame/poster.webp"
                alt={lang === "zh" ? "小芝麻的蛋壳圣诞海报" : "Little Sesame’s eggshell Christmas poster"}
                width={1440}
                height={1800}
                className="mx-auto h-auto w-[64%] max-w-76 -rotate-3 shadow-xl motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:rotate-0 motion-safe:group-focus-visible:-translate-y-2 motion-safe:group-focus-visible:rotate-0"
              />
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}

function FilmEntry({ lang }: { lang: "zh" | "en" }) {
  const zh = lang === "zh";
  return (
    <Link href={sesame.href} className="group mb-6 block focus-visible:outline-2 focus-visible:outline-amber-400 sm:mb-8 sm:grid sm:grid-cols-[minmax(0,36%)_1fr] sm:items-center sm:gap-14">
      <div className="relative overflow-hidden">
        <Image unoptimized src="/sesame/cover.webp" alt="" width={600} height={750}
          className="block h-auto w-full" />
        <Image unoptimized src="/sesame/winding.webp" alt="" width={400} height={500}
          className="absolute inset-0 hidden w-full opacity-0 motion-safe:transition-opacity motion-safe:duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:hover)]:block" />
        <span className="absolute bottom-2 left-2 flex items-center gap-2 rounded-full bg-black/80 px-2.5 py-1 font-mono text-[11px] text-white sm:bottom-4 sm:left-4">
          <svg aria-hidden="true" width="9" height="10" viewBox="0 0 9 10"><path fill="currentColor" d="M0 0 9 5 0 10Z" /></svg>
          01:05
        </span>
      </div>
      <div className="mt-5 max-w-md sm:mt-0">
        <p className="font-mono text-[11px] uppercase tracking-wider text-amber-200">{zh ? "动画短片" : "Animated short"} · 2026</p>
        <h2 className="mt-1 text-balance font-display text-3xl group-hover:text-amber-200 sm:mt-4 sm:text-4xl">{sesame[lang]} ↗</h2>
        <p className="mt-5 leading-relaxed text-stone-300">
          {zh ? "我把早餐剥下来的蛋壳变成一场圣诞雪。雪滚成了一颗汤圆，壳一裂，黑芝麻馅长腿跑了。"
            : "I turned the eggshells from my breakfast into Christmas snow. A snowball cracks open like a tangyuan, and the sesame filling makes a run for it."}
        </p>
      </div>
    </Link>
  );
}

export function PhotographyAlbum({ view }: { view: View }) {
  const { lang } = useLanguage();
  const zh = lang === "zh";

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || photos.length === 0) return null;
      return (prev - 1 + photos.length) % photos.length;
    });
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || photos.length === 0) return null;
      return (prev + 1) % photos.length;
    });
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        showPrev();
      } else if (event.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto =
    lightboxIndex !== null && photos[lightboxIndex]
      ? photos[lightboxIndex]
      : null;

  return (
    <div
      key={view}
      data-selection-sound
      lang={zh ? "zh-CN" : "en"}
      className="min-h-0 flex-1 overflow-y-auto bg-[#050505] text-[#f5f3ef]"
    >
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 sm:py-12">
        <header className="border-b border-white/15 pb-5">
          <Link
            href="/#gallery"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400 transition hover:text-[#f23838]"
          >
            ← {zh ? "返回作品集" : "Back to Portfolio"}
          </Link>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-5">
            <h1 className="font-display text-4xl font-normal tracking-tight sm:text-5xl">
              {playground[lang]}
            </h1>
            <nav aria-label={zh ? "筛选创作" : "Filter by medium"} className="flex gap-6 text-sm">
              {views.map((item) => (
                <Link key={item.id} href={item.id === "all" ? playground.href : `/playground?view=${item.id}`}
                  replace scroll={false} aria-current={view === item.id ? "page" : undefined}
                  className={view === item.id ? "underline decoration-[#f23838] underline-offset-8" : "text-stone-400 hover:text-white"}>
                  {item[lang]}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <div className={view !== "photography" ? "mt-8" : "mt-8 columns-2 gap-3 sm:gap-5 md:columns-3"}>
          {view === "all" && <MediumEntries lang={lang} />}
          {view === "animation" && <FilmEntry lang={lang} />}
          {view === "photography" && photos.map((photo, index) => (
            <figure key={photo.id} className="mb-6 break-inside-avoid sm:mb-8">
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`${photo.location[lang]} · ${index + 1}`}
                className="block w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-amber-400"
              >
                <img
                  src={photo.src}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  alt={photo.location[lang]}
                  className="block h-auto w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.025]"
                />
              </button>
              <figcaption className="mt-2 flex items-center gap-1.5 text-xs tracking-wide text-stone-400">
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
                  <path d="M21 3 3 10.5l7.5 3L13.5 21 21 3Z" />
                </svg>
                {photo.location[lang]}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {activePhoto && lightboxIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.location[lang]}
          onClick={closeLightbox}
          onContextMenu={(e) => e.preventDefault()}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black/92 p-4 backdrop-blur-md select-none sm:p-8"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label={zh ? "关闭大图" : "Close lightbox"}
            className="absolute right-5 top-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-sm text-stone-200 transition hover:border-[#f23838] hover:text-white"
          >
            ✕
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label={zh ? "上一张" : "Previous photo"}
            className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-base text-stone-200 transition hover:border-[#f23838] hover:text-white sm:left-6"
          >
            ←
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[84vh] max-w-[90vw] flex-col items-center"
          >
            <div className="min-h-0">
              <img
                src={activePhoto.src}
                alt={activePhoto.location[lang]}
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="max-h-[72vh] w-auto max-w-full rounded-[2px] object-contain"
              />
            </div>
            <div className="mt-4 flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-stone-300">
              <span className="text-[#c88d4b]">
                {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
              </span>
              <span className="text-stone-600">·</span>
              <span>{activePhoto.location[lang]}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label={zh ? "下一张" : "Next photo"}
            className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-base text-stone-200 transition hover:border-[#f23838] hover:text-white sm:right-6"
          >
            →
          </button>
        </div>
      ) : null}
    </div>
  );
}
