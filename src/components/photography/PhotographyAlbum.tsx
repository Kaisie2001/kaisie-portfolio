"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { PHOTOGRAPHY_COLLECTION as photos } from "@/lib/photographyCatalog";

export function PhotographyAlbum() {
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
      lang={zh ? "zh-CN" : "en"}
      className="min-h-0 flex-1 overflow-y-auto bg-[#050505] text-[#f5f3ef]"
    >
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-20">
        <header className="border-b border-white/10 pb-8">
          <Link
            href="/#gallery"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400 transition hover:text-[#f23838]"
          >
            ← {zh ? "返回作品集" : "Back to Portfolio"}
          </Link>
          <h1 className="mt-4 font-display text-4xl font-normal tracking-tight text-[#f5f3ef] sm:text-5xl">
            {zh ? "摄影作品" : "Photography"}
          </h1>
        </header>

        <div className="mt-8 columns-2 gap-3 sm:gap-5 md:columns-3">
          {photos.map((photo, index) => (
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
