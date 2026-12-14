"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Lang } from "@/lib/projectsCatalog";

export interface CaseStudyFigure {
  src: string;
  alt: Record<Lang, string>;
  caption?: Record<Lang, string>;
}

export interface CaseStudySection {
  number: string;
  title: Record<Lang, string>;
  paragraphs: readonly Record<Lang, string>[];
  bullets?: readonly Record<Lang, string>[];
  figures?: readonly CaseStudyFigure[];
}

export interface CaseStudyContent {
  number: string;
  year: string;
  domain: Record<Lang, string>;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  role: Record<Lang, string>;
  methods: string;
  outcome: Record<Lang, string>;
  heroFigure: CaseStudyFigure;
  actions?: readonly {
    label: Record<Lang, string>;
    href: string;
    external?: boolean;
    primary?: boolean;
  }[];
  sections: readonly CaseStudySection[];
}

const DARK_FIGURES = new Set([
  "/images/projects/velobotics-cover.svg",
  "/images/projects/local-life-cover.svg",
  "/images/projects/tracewall-cover.png",
]);

export function CaseStudyTemplate({ content }: { content: CaseStudyContent }) {
  const { lang } = useLanguage();
  const zh = lang === "zh";

  const figureMatClass = (src: string) =>
    DARK_FIGURES.has(src) ? "bg-[#0d0e0d]" : "bg-[#f5f3ee] p-2";

  return (
    <div
      data-dark-work-page="true"
      className="min-h-0 flex-1 overflow-y-auto bg-[#050505] text-[#f5f3ef]"
    >
      <article
        className="mx-auto max-w-4xl px-6 py-14 sm:py-20"
        lang={zh ? "zh-CN" : "en"}
      >
        <Link
          href="/#gallery"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400 underline decoration-white/25 underline-offset-4 transition hover:text-[#f5f3ef] hover:decoration-[#f23838]"
        >
          ← {zh ? "返回精选作品墙" : "Back to Selected Works"}
        </Link>

        <header className="mt-8 border-b border-white/10 pb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-stone-400">
            <span className="text-[#f23838]">PROJECT {content.number}</span> · {content.year} ·{" "}
            {content.domain[lang]}
          </p>
          <h1 className="mt-3 font-display text-3xl font-normal tracking-tight text-[#f5f3ef] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
            {content.title[lang]}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#bcb9b2] sm:text-base">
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
                        ? "inline-flex items-center gap-2 rounded-full bg-[#f23838] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition hover:bg-[#d92d2d]"
                        : "inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#f5f3ef] transition hover:border-white/55"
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
                        ? "inline-flex items-center gap-2 rounded-full bg-[#f23838] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition hover:bg-[#d92d2d]"
                        : "inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#f5f3ef] transition hover:border-white/55"
                    }
                  >
                    {action.label[lang]} <span aria-hidden="true">→</span>
                  </Link>
                ),
              )}
            </div>
          ) : null}

          <dl className="mt-8 grid gap-4 rounded-xl border border-white/12 bg-white/[0.03] p-5 sm:grid-cols-3 sm:gap-6">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-400">
                {zh ? "角色与定位" : "Role"}
              </dt>
              <dd className="mt-1.5 text-sm leading-snug text-[#f5f3ef]">
                {content.role[lang]}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-400">
                {zh ? "方法与技术栈" : "Methods & Stack"}
              </dt>
              <dd className="mt-1.5 font-mono text-xs leading-relaxed text-[#c8c4bc]">
                {content.methods}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-400">
                {zh ? "核心成果" : "Outcome"}
              </dt>
              <dd className="mt-1.5 text-sm leading-snug text-[#f5f3ef]">
                {content.outcome[lang]}
              </dd>
            </div>
          </dl>
        </header>

        <figure className="mt-10 overflow-hidden rounded-xl border border-white/14 bg-[#111211] p-3 shadow-2xl">
          <div className={`overflow-hidden rounded-lg ${figureMatClass(content.heroFigure.src)}`}>
            <img
              src={content.heroFigure.src}
              alt={content.heroFigure.alt[lang]}
              className="w-full rounded object-contain"
            />
          </div>
          {content.heroFigure.caption ? (
            <figcaption className="px-2 pt-3 text-xs leading-relaxed text-stone-400">
              {content.heroFigure.caption[lang]}
            </figcaption>
          ) : null}
        </figure>

        <div className="mt-14 space-y-14">
          {content.sections.map((section) => (
            <section
              key={section.number}
              className="border-t border-white/10 pt-10"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#f23838]">
                {section.number}
              </p>
              <h2 className="mt-2 font-display text-2xl font-normal tracking-tight text-[#f5f3ef] sm:text-[1.7rem]">
                {section.title[lang]}
              </h2>

              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#c8c4bc]">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p[lang]}</p>
                ))}
              </div>

              {section.bullets && section.bullets.length > 0 ? (
                <ul className="mt-5 space-y-2.5 border-l-2 border-[#f23838]/60 pl-4 text-sm leading-relaxed text-[#d6d3cd] sm:text-[15px]">
                  {section.bullets.map((b, idx) => (
                    <li key={idx}>{b[lang]}</li>
                  ))}
                </ul>
              ) : null}

              {section.figures && section.figures.length > 0 ? (
                <div
                  className={`mt-7 grid gap-5 ${section.figures.length > 1 ? "sm:grid-cols-2" : ""}`}
                >
                  {section.figures.map((fig) => (
                    <figure
                      key={fig.src}
                      className="overflow-hidden rounded-xl border border-white/14 bg-[#111211] p-3 shadow-xl"
                    >
                      <div className={`overflow-hidden rounded-lg ${figureMatClass(fig.src)}`}>
                        <img
                          src={fig.src}
                          alt={fig.alt[lang]}
                          className="w-full rounded object-contain"
                          loading="lazy"
                        />
                      </div>
                      {fig.caption ? (
                        <figcaption className="px-1 pt-2.5 text-xs leading-relaxed text-stone-400">
                          {fig.caption[lang]}
                        </figcaption>
                      ) : null}
                    </figure>
                  ))}
                </div>
              ) : null}
            </section>
          ))}
        </div>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
          <Link
            href="/#gallery"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400 underline decoration-white/25 underline-offset-4 transition hover:text-[#f5f3ef]"
          >
            ← {zh ? "返回精选作品墙" : "Back to Selected Works"}
          </Link>
          <Link
            href="/resume"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400 underline decoration-white/25 underline-offset-4 transition hover:text-[#f5f3ef]"
          >
            {zh ? "查看完整履历与简历 →" : "Resume & Background →"}
          </Link>
        </footer>
      </article>
    </div>
  );
}
