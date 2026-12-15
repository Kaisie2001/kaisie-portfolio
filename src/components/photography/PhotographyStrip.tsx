"use client";

import Link from "next/link";
import { PHOTOGRAPHY_COLLECTION } from "@/lib/photographyCatalog";
import type { Lang } from "@/lib/projectsCatalog";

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
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#f23838]">
              {zh ? "镜头之外 · 持续更新" : "OFF THE CLOCK · ALBUM"}
            </p>
            <h3
              id="home-photography-heading"
              className="mt-2 font-display text-2xl font-normal tracking-tight text-[#f5f3ef] sm:text-3xl"
            >
              {zh ? "摄影相册" : "Photography"}
            </h3>
          </div>

          <Link
            href="/photography"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f5f3ef] transition hover:border-[#f23838] hover:text-[#f23838]"
          >
            {zh
              ? `打开在线相册 (${PHOTOGRAPHY_COLLECTION.length})`
              : `Open Album (${PHOTOGRAPHY_COLLECTION.length})`}{" "}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {featured.map((photo) => (
            <Link
              key={photo.id}
              href="/photography"
              className="group overflow-hidden rounded-lg border border-white/10 bg-[#0d0e0d] transition hover:border-white/30"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.location[lang]}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <p className="px-2.5 py-2 font-mono text-[10.5px] tracking-[0.1em] text-stone-300">
                {photo.location[lang]}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
