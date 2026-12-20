"use client";

import { useState } from "react";
import Link from "next/link";
import { playground } from "@/lib/playground";
import type { Lang } from "@/lib/projectsCatalog";
import s from "./cards.module.css";

const cards = [
  { medium: "photography", en: "Photography", zh: "摄影", number: "01" },
  { medium: "animation", en: "Animation", zh: "动画", number: "02" },
] as const;

function LabelMark({ photo }: { photo: boolean }) {
  if (photo) return (
    <g transform="translate(100 119)">
      <path className={s.focus} fill="none" stroke="#241910" strokeWidth="2.5"
        d="M-21-25h-16v14m0 22v14h16m42 0h16V11m0-22v-14H21" />
      <circle r="16.5" fill="#b01f10" />
    </g>
  );
  return (
    <g transform="translate(100 119)">
      <path d="M-58 5q10-22 24-19m9-7q11-7 19-6m18 0q11 1 19 11m9 3q15 5 20 19"
        fill="none" stroke="#2c2018" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="-60" cy="19" r="10.5" opacity=".27" />
      <circle cx="-31" r="10.5" opacity=".46" />
      <circle cy="-12" r="10.5" opacity=".66" />
      <circle cx="31" r="10.5" opacity=".84" />
      <circle className={s.ball} cx="60" cy="19" r="10.5" fill="#b01f10" />
    </g>
  );
}

// Fixed viewBox dimensions keep the printed elements and recessed edges aligned at any scale.
function MemoryCard({ card }: { card: typeof cards[number] }) {
  const photo = card.medium === "photography";
  const id = card.medium;
  const paint = (key: string) => `url(#${id}-${key})`;
  const shell = "M12 2H159Q163 2 166 5L194 32Q198 36 198 40V73H194V98H198V224H194V239H198V252Q198 258 192 258H8Q3 258 3 252V103H7V56H3V12Q3 2 12 2Z";
  return (
    <svg className={s.card} viewBox="0 0 200 266" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id+"-rim"} x1="0" x2=".68" y1="0" y2="1">
          <stop stopColor="#ffe0b1"/><stop offset=".12" stopColor="#6a5540"/>
          <stop offset=".29" stopColor="#292729"/><stop offset=".56" stopColor="#090808"/>
          <stop offset=".9" stopColor="#242021"/><stop offset="1" stopColor="#090707"/>
        </linearGradient>
        <linearGradient id={id+"-case"} x1="0" x2=".88" y1="0" y2=".5">
          <stop stopColor="#392d24"/><stop offset=".22" stopColor="#211c18"/>
          <stop offset=".64" stopColor="#141314"/><stop offset="1" stopColor="#0a0909"/>
        </linearGradient>
        <linearGradient id={id+"-paper"} x1=".18" x2=".65" y1="0" y2="1">
          <stop stopColor="#eed9b7"/><stop offset=".2" stopColor="#e0c5a1"/>
          <stop offset=".62" stopColor="#d6ba97"/><stop offset="1" stopColor="#cba985"/>
        </linearGradient>
        <linearGradient id={id+"-lip"} x2="0" y2="1">
          <stop stopColor="#75685c"/><stop offset=".7" stopColor="#c1ad96"/><stop offset="1" stopColor="#ead5b8"/>
        </linearGradient>
        <filter id={id+"-grain"} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="3" seed={photo ? 17 : 23} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <clipPath id={id+"-clip"}><path d={shell}/></clipPath>
      </defs>
      <path d={shell} fill="#050505" transform="translate(0 7)" />
      <path d={shell} fill={paint("case")} stroke={paint("rim")} strokeWidth="2.5" />
      <g clipPath={paint("clip")}>
        <path d="M4 53V10Q4 3 13 3H115" stroke="#fff0d2" opacity=".38" fill="none" />
        <path d="M6 253H194M18 250H179" stroke="#948373" strokeWidth=".9" opacity=".3" />
        <rect x="13" y="29" width="173" height="217" rx="13" fill="#070606" stroke="#635548" strokeWidth=".8" />
        <rect x="17" y="34" width="165" height="208" rx="10" fill={paint("lip")} />
        <rect width="200" height="266" filter={paint("grain")} opacity=".22" style={{mixBlendMode:"soft-light"}} />
        <g fill="#1b140f">
          <rect x="17" y="45" width="165" height="197" rx="8" fill={paint("paper")} stroke="#f9e1c0" strokeWidth=".75" />
          <g fontFamily="var(--font-geist-mono),monospace" fontWeight="700">
            <text x="26" y="69" fontSize="13" letterSpacing=".6">KATHY WU</text>
            <text x="172" y="69" fontSize="15" textAnchor="end">{card.number}</text>
            <text x="172" y="233" fontSize="16" textAnchor="end" letterSpacing="-.4">64 GB</text>
          </g>
          <LabelMark photo={photo} />
          <text x="100" y="197" textAnchor="middle" textLength={photo ? 151 : 142} lengthAdjust="spacingAndGlyphs"
            fontFamily="Arial, sans-serif" fontSize="45" fontWeight="900" fill="#17110e" stroke="#17110e" strokeWidth="1.6" letterSpacing="1.2">
            {card.en.toUpperCase()}
          </text>
          <path d="M17 208H182" stroke="#a22315" strokeWidth="6" />
          <rect x="17" y="45" width="165" height="197" rx="8" filter={paint("grain")} opacity=".21" style={{mixBlendMode:"multiply"}} />
        </g>
      </g>
      <path fill="#74190c" d="M0 58H7V86H0z"/><path fill="#e13820" d="M0 58H5V83H0z"/>
      <path stroke="#ff9f75" d="M.5 82V59H5"/><path d="M194 76h5v18h-5" fill="#191616"/>
    </svg>
  );
}

export function PlaygroundCards({ lang }: { lang: Lang }) {
  const [pressed, setPressed] = useState<string | null>(null);
  return (
    <section id="playground" className="mx-auto max-w-[1160px] px-[clamp(18px,4.5vw,56px)] py-12 text-[#f5f3ef]">
      <div className="flex items-center justify-between border-t border-white/15 pt-8">
        <h2 className="font-display text-3xl sm:text-4xl">{playground[lang]}</h2>
        <Link href={playground.href} className="py-3 text-sm hover:text-amber-400">
          {lang === "zh" ? "全部创作" : "View all work"} →
        </Link>
      </div>
      <div className={s.pair}>
        {cards.map(card => (
          <Link className={s.entry} key={card.medium} href={`${playground.href}?view=${card.medium}`}
            aria-label={card[lang]} data-medium={card.medium}
            data-pressed={pressed === card.medium}
            onPointerDown={event => {
              if (event.isPrimary && event.pointerType !== "mouse") setPressed(card.medium);
            }}
            onPointerCancel={() => setPressed(null)}
            onPointerUp={() => setPressed(null)}
            onPointerLeave={() => setPressed(null)}>
            <MemoryCard card={card} />
          </Link>
        ))}
      </div>
    </section>
  );
}
