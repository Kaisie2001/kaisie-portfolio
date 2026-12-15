"use client";

import Link from "next/link";
import { PHOTOGRAPHY_COLLECTION } from "@/lib/photographyCatalog";
import type { Lang } from "@/lib/projectsCatalog";
import styles from "./filmStrip.module.css";

export function PhotographyStrip({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  const featured = PHOTOGRAPHY_COLLECTION.filter((p) => p.featured).slice(0, 6);

  return (
    <section
      aria-labelledby="home-photography-heading"
      className="mx-auto max-w-[1160px] px-[clamp(18px,4.5vw,56px)] pt-12 pb-6 sm:pt-16"
    >
      <div className="border-t border-white/10 pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3
            id="home-photography-heading"
            className="font-display text-2xl font-normal tracking-tight text-[#f5f3ef] sm:text-3xl"
          >
            {zh ? "摄影作品" : "Photography"}
          </h3>

          <Link
            href="/photography"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f5f3ef] transition hover:border-[#f23838] hover:text-[#f23838]"
          >
            {zh
              ? `打开胶片相册 (${PHOTOGRAPHY_COLLECTION.length})`
              : `Open Film Album (${PHOTOGRAPHY_COLLECTION.length})`}{" "}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* 35mm Film Strip Contact Preview */}
        <div className={`${styles.filmStrip} mt-6`}>
          <div className={styles.sprocketTrack} aria-hidden="true" />
          <div className={styles.rebateBar} aria-hidden="true">
            <span>CASSY FILM · 35MM</span>
            <span>{zh ? "精选底片" : "CONTACT PREVIEW"}</span>
          </div>

          <div className="grid grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
            {featured.map((photo, idx) => (
              <Link
                key={photo.id}
                href="/photography"
                className={`${styles.frameCell} group focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#f23838]`}
              >
                <div className={styles.frameHeader}>
                  <span>{String(idx + 1).padStart(2, "0")}A</span>
                  <span className="text-[9px] text-[#c88d4b]/60">▶</span>
                </div>

                <div className={styles.frameWindow}>
                  <img
                    src={photo.src}
                    alt={photo.location[lang]}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-contain transition duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className={styles.frameFooter}>
                  <span className="truncate">{photo.location[lang]}</span>
                  <span className="text-[9px] text-stone-500 transition group-hover:text-[#f23838]">
                    ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className={styles.rebateBarBottom} aria-hidden="true">
            <span>SAFETY FILM 5063</span>
            <span>KXIN.DEV</span>
          </div>
          <div className={styles.sprocketTrack} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
