"use client";

import Link from "next/link";
import { PHOTOGRAPHY_COLLECTION } from "@/lib/photographyCatalog";
import type { Lang } from "@/lib/projectsCatalog";
import styles from "./filmStrip.module.css";

export function PhotographyStrip({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  const strips = [
    ["hk-1", "hk-4", "beijing-1", "hk-5", "shanghai-2"],
    ["qinhuangdao-8", "hk-3", "shanghai-1", "qinhuangdao-1", "taiwan-6"],
  ];

  return (
    <section className="mx-auto max-w-[1160px] px-[clamp(18px,4.5vw,56px)] py-12">
      <Link href="/photography" className="block border-t border-white/15 pt-8 text-[#f5f3ef]">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-3xl sm:text-4xl">{zh ? "摄影" : "Photography"}</h2>
          <span className="py-3 text-sm hover:text-amber-400">
            {zh ? "全部照片" : "View all photos"} →
          </span>
        </div>
        <div className={styles.stack} aria-hidden="true">
          {strips.map((frames) => (
            <div className={styles.strip} key={frames[0]}>
              {frames.map((id) => {
                const photo = PHOTOGRAPHY_COLLECTION.find((entry) => entry.id === id);
                return photo && (
                  <span className={styles.frame} key={id}>
                    <img src={photo.src} alt="" loading="lazy" decoding="async" />
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </Link>
    </section>
  );
}
