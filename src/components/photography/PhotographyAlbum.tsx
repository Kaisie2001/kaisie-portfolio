"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  PHOTO_CITIES,
  PHOTOGRAPHY_COLLECTION,
  type PhotoCity,
} from "@/lib/photographyCatalog";

export function PhotographyAlbum() {
  const { lang } = useLanguage();
  const zh = lang === "zh";

  const [selectedCity, setSelectedCity] = useState<"all" | PhotoCity>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(
    () =>
      selectedCity === "all"
        ? PHOTOGRAPHY_COLLECTION
        : PHOTOGRAPHY_COLLECTION.filter((photo) => photo.city === selectedCity),
    [selectedCity]
  );

  const cityCounts = useMemo(() => {
    const counts: Record<"all" | PhotoCity, number> = {
      all: PHOTOGRAPHY_COLLECTION.length,
      hk: 0,
      beijing: 0,
      shanghai: 0,
      qinhuangdao: 0,
      tainan: 0,
    };
    for (const item of PHOTOGRAPHY_COLLECTION) {
      counts[item.city] += 1;
    }
    return counts;
  }, []);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || visiblePhotos.length === 0) return null;
      return (prev - 1 + visiblePhotos.length) % visiblePhotos.length;
    });
  }, [visiblePhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || visiblePhotos.length === 0) return null;
      return (prev + 1) % visiblePhotos.length;
    });
  }, [visiblePhotos.length]);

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
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null;

  return (
    <div
      lang={zh ? "zh-CN" : "en"}
      className="min-h-0 flex-1 overflow-y-auto bg-[#050505] text-[#f5f3ef]"
    >
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-20">
        {/* Clean Editorial Header */}
        <header className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <Link
              href="/#gallery"
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400 transition hover:text-[#f23838]"
            >
              ← {zh ? "返回作品集" : "Back to Portfolio"}
            </Link>
            <h1 className="mt-4 font-display text-4xl font-normal tracking-tight text-[#f5f3ef] sm:text-5xl">
              {zh ? "摄影相册" : "Photography"}
            </h1>
          </div>

          {/* City Location Filters */}
          <div
            role="tablist"
            aria-label={zh ? "按拍摄地点筛选" : "Filter by location"}
            className="flex flex-wrap items-center gap-2"
          >
            {PHOTO_CITIES.map((city) => {
              const count = cityCounts[city.id];
              if (city.id !== "all" && count === 0) return null;
              const active = selectedCity === city.id;
              return (
                <button
                  key={city.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCity(city.id);
                    setLightboxIndex(null);
                  }}
                  className={
                    active
                      ? "cursor-pointer rounded-full border border-[#f23838] bg-[#f23838] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.08em] text-white transition"
                      : "cursor-pointer rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.08em] text-stone-300 transition hover:border-white/40 hover:text-white"
                  }
                >
                  {zh ? city.zh : city.en}{" "}
                  <span className={active ? "text-white/80" : "text-stone-500"}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Natural Aspect Contact-Sheet Grid (Masonry columns) */}
        <div
          onContextMenu={(e) => e.preventDefault()}
          className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3"
        >
          {visiblePhotos.map((photo, index) => (
            <figure
              key={photo.id}
              className="group relative break-inside-avoid overflow-hidden rounded-lg border border-white/10 bg-[#0d0e0d]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`${photo.location[lang]} — ${index + 1}`}
                className="block w-full cursor-zoom-in text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#f23838]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={photo.src}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    alt={photo.location[lang]}
                    className="block h-auto w-full select-none object-cover transition duration-500 ease-out group-hover:scale-[1.018]"
                  />
                </div>
                <figcaption className="flex items-center justify-between px-3.5 py-2.5 font-mono text-[11px] tracking-[0.12em] text-stone-300">
                  <span>{photo.location[lang]}</span>
                  <span className="text-stone-600 transition group-hover:text-[#f23838]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Overlay */}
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
            className="flex max-h-[82vh] max-w-[90vw] flex-col items-center"
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.location[lang]}
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              className="max-h-[76vh] w-auto max-w-full rounded-md object-contain shadow-2xl"
            />
            <div className="mt-4 flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-stone-300">
              <span className="text-[#f23838]">
                {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                {String(visiblePhotos.length).padStart(2, "0")}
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
