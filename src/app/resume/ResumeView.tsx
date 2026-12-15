"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACT_LINKS } from "@/lib/contactLinks";
import { SocialIcons } from "@/components/SocialIcons";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { OnlineCvModal } from "@/components/resume/OnlineCvModal";

const EDUCATION_SUMMARY = {
  en: [
    { school: "HKU", line: "Master of Digital Urban Management (2025 – 2026)" },
    { school: "SCUT", line: "BEng in Urban & Rural Planning (2020 – 2025)" },
  ],
  zh: [
    { school: "香港大学", line: "数字城市管理硕士（2025 – 2026）" },
    { school: "华南理工大学", line: "城乡规划工学学士（2020 – 2025）" },
  ],
};

const EXPERIENCE = [
  {
    company: {
      en: "Beijing Velobotics Technology",
      zh: "智行者科技有限公司",
    },
    role: {
      en: "Product Management Intern · Smart Mobility",
      zh: "智能出行产品经理实习生",
    },
    dates: "Sep – Dec 2026",
    bullets: {
      en: [
        "Reframed low onboard AI guide adoption on autonomous sightseeing vehicles as a first-use interaction barrier.",
        "Structured deterministic journey states and built Three.js/WebGL + TTS prototypes for engineering handover.",
      ],
      zh: [
        "重构自动驾驶观光车 AI 导览首次交互门槛，输出确定性旅程状态机与异常规则。",
        "独立搭建 Three.js/WebGL 与 TTS 交互原型，推动研发与设计工程对齐。",
      ],
    },
  },
  {
    company: { en: "Changan Automobile", zh: "长安汽车" },
    role: {
      en: "Product Planning Intern · Autonomous Mobility",
      zh: "自动驾驶出行产品规划实习生",
    },
    dates: "Jun – Sep 2026",
    bullets: {
      en: [
        "Benchmarked Robotaxi/RoboVan ODD and business models; structured end-to-end PUDO, boarding, and exception service rules.",
        "Rebuilt a 3-tier AI-assisted NPS taxonomy achieving ~90% validated accuracy across 280+ records.",
      ],
      zh: [
        "对标国内外 Robotaxi/RoboVan ODD 与商业模式，梳理上下车与异常接管全流程规则。",
        "重构三级 NPS AI 分类流，在 280+ 条用户反馈中实现约 90% 验证准确率。",
      ],
    },
  },
  {
    company: { en: "Boolv Technology", zh: "Boolv Technology" },
    role: {
      en: "AI Product & Operations Intern",
      zh: "AI 产品与运营实习生",
    },
    dates: "Dec 2025 – May 2026",
    bullets: {
      en: [
        "Worked directly alongside the CEO at an early-stage B2C AI-video startup on competitor research and conversion flows.",
        "Owned Message Notification product specifications and shipped an SEO landing-page prototype.",
      ],
      zh: [
        "直接协同早期 B2C AI 视频初创公司 CEO 推进竞品分析与用户转化方案。",
        "负责消息通知模块 PRD 规范编写，并落地 SEO 着陆页原型。",
      ],
    },
  },
  {
    company: { en: "TEC-DO Technology", zh: "钛动科技 (TEC-DO)" },
    role: {
      en: "Media Operations Intern · Data & Issue Resolution",
      zh: "海外媒体运营实习生（数据与问题闭环）",
    },
    dates: "Jun – Aug 2025",
    bullets: {
      en: [
        "Monitored overseas B2B advertising performance and diagnosed delivery anomalies.",
        "Partnered with operations, QA, and engineering teams across root-cause verification and issue closure.",
      ],
      zh: [
        "持续监控海外 B2B 广告投放效果与异常波动，快速定位投放问题。",
        "协同运营、QA 与研发团队完成根因排查、验证与闭环修复。",
      ],
    },
  },
  {
    company: {
      en: "Guangzhou Urban Planning & Design Survey Research Institute (GZPI)",
      zh: "广州市城市规划勘测设计研究院 (GZPI)",
    },
    role: {
      en: "Planning Intern",
      zh: "城市规划实习生",
    },
    dates: "Sep – Dec 2023",
    bullets: {
      en: [
        "Led field surveys, spatial data collection, and heritage documentation for Yaohua Street and Huangpu District conservation projects.",
        "Analysed resident questionnaires using Excel modelling to support planning review deliverables.",
      ],
      zh: [
        "参与耀华大街与黄埔区历史保护项目实地调研、空间测绘与建库工作。",
        "用 Excel 建模分析居民调研问卷数据，形成片区保护与规划汇报材料。",
      ],
    },
  },
];

export function ResumeView({
  embedded = false,
}: {
  embedded?: boolean;
} = {}) {
  const { lang } = useLanguage();
  const zh = lang === "zh";
  const NameHeading = embedded ? "h2" : "h1";
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <div
      id={embedded ? "resume" : undefined}
      className={
        embedded
          ? "bg-transparent text-[#f5f3ef]"
          : "min-h-0 flex-1 overflow-y-auto bg-[#050505] text-[#f5f3ef]"
      }
    >
      <div
        className={`mx-auto max-w-4xl px-6 ${embedded ? "py-14 sm:py-24" : "py-14 sm:py-20"}`}
        lang={zh ? "zh-CN" : "en"}
      >
        {/* Top split profile card */}
        <ScrollReveal>
          <section className="grid overflow-hidden rounded-2xl border border-white/10 bg-[#111210]/95 backdrop-blur-sm sm:grid-cols-[280px_1fr]">
          <div className="relative bg-[#0d0e0d]">
            <img
              src="/images/hero/cassy-fishing.jpg"
              alt={
                zh
                  ? "Cassy Wu（吴凯欣）出海生活照"
                  : "Cassy Wu (Kaixin Wu)"
              }
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-between p-7 text-[#f5f3ef] sm:p-9">
            <div>
              <NameHeading className="font-display text-3xl font-normal tracking-tight text-[#f5f3ef] sm:text-4xl">
                Cassy Wu (Kaixin Wu)
              </NameHeading>

              <div className="mt-3 space-y-1 text-xs leading-relaxed text-stone-300">
                {EDUCATION_SUMMARY[lang].map((edu) => (
                  <p key={edu.school}>
                    <span className="font-medium text-[#f5f3ef]">{edu.school}</span>
                    <span className="text-stone-400"> · {edu.line}</span>
                  </p>
                ))}
              </div>

              <dl className="mt-5 space-y-3.5 border-t border-white/10 pt-4 text-xs">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-400">
                    {zh ? "邮箱" : "Email"}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={CONTACT_LINKS.email}
                      className="text-stone-200 underline decoration-white/25 underline-offset-4 transition hover:text-[#f23838]"
                    >
                      {CONTACT_LINKS.emailDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-400">
                    {zh ? "电话" : "Phone"}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${CONTACT_LINKS.phone.replace(/\s+/g, "")}`}
                      className="text-stone-200 transition hover:text-[#f23838]"
                    >
                      {CONTACT_LINKS.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <SocialIcons variant="dark" />
              <button
                type="button"
                onClick={() => setCvOpen(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#f5f3ef] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-stone-900 transition hover:bg-[#f23838] hover:text-white"
              >
                {zh ? "在线简历" : "View CV"} ↗
              </button>
            </div>
          </div>
          </section>
        </ScrollReveal>

        {/* Personal, non-work "A Bit About Me" — Life & Hobbies separated from Life/Work Attitude */}
        <ScrollReveal delayMs={80}>
          <section className="mt-14 border-t border-white/10 pt-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400">
            {zh ? "工作与专业之外" : "Personal Note"}
          </p>
          <h2 className="mt-2 font-display text-2xl font-normal tracking-tight text-[#f5f3ef] sm:text-3xl">
            {zh ? "关于生活里的我" : "A Bit About Me"}
          </h2>
          <div className="mt-5 max-w-3xl space-y-4 text-[15px] leading-relaxed text-[#c8c4bc] sm:text-base">
            <p>
              {zh ? (
                <>
                  我在内地长大，本科在广州读了五年书，后来来到香港念研究生，开启了全新的城市和生活体验。工作与学习之外，我的日常很有活力：喜欢
                  <Link
                    href="/photography"
                    className="text-[#f5f3ef] underline decoration-white/25 underline-offset-4 transition hover:text-[#f23838] hover:decoration-[#f23838]"
                  >
                    摄影
                  </Link>
                  、打羽毛球、唱歌和听摇滚乐，最爱的歌手是戴佩妮；业余还学会了架子鼓、拇指琴和吹笛子！超级喜欢猫和狗，平时也会看不少小说和人文社科类的书，一直保持好奇心。
                </>
              ) : (
                <>
                  Originally from Mainland China, I spent five years in Guangzhou for my undergrad before moving to Hong Kong for graduate school! Outside of work and study, I keep life upbeat and hands-on:{" "}
                  <Link
                    href="/photography"
                    className="text-[#f5f3ef] underline decoration-white/25 underline-offset-4 transition hover:text-[#f23838] hover:decoration-[#f23838]"
                  >
                    taking photos
                  </Link>
                  , playing badminton, singing along to rock music (Penny Tai is my favorite!), and picking up the drums, kalimba, and flute. I also love spending time with cats and dogs and reading novels and humanities books whenever something catches my curiosity.
                </>
              )}
            </p>
            <p className="border-l-2 border-[#f23838]/80 pl-4 text-[#e2dfd7]">
              {zh ? (
                <>
                  关于面对学习、工作和生活的态度，我很喜欢的一句话是：
                  <span className="font-medium text-white">
                    “It&apos;s not hard, it&apos;s just new.”
                  </span>{" "}
                  不管是来到一座新城市、接手一个从没做过的产品挑战，还是从零拿起一件乐器，我都习惯把它当成好玩的新事物，先冲去试试看、边做边学会！
                </>
              ) : (
                <>
                  Across study, work, and everyday life, one line I love living by is:{" "}
                  <span className="font-medium text-white">
                    &ldquo;It&apos;s not hard, it&apos;s just new.&rdquo;
                  </span>{" "}
                  Whether jumping into a new city, tackling an unfamiliar product challenge, or picking up a brand-new instrument, I prefer meeting new things with excitement rather than hesitation.
                </>
              )}
            </p>
          </div>
          </section>
        </ScrollReveal>

        {/* Work Experience — vertical timeline */}
        <section className="mt-14 border-t border-white/10 pt-10">
          <ScrollReveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400">
              {zh ? "履历时间轴" : "Career Timeline"}
            </p>
            <h2 className="mt-2 font-display text-2xl font-normal tracking-tight text-[#f5f3ef] sm:text-3xl">
              {zh ? "工作与实习经历" : "Work Experience"}
            </h2>
          </ScrollReveal>

          <div className="mt-8">
            {EXPERIENCE.map((exp, index) => {
              const isFirst = index === 0;
              const isLast = index === EXPERIENCE.length - 1;

              return (
                <ScrollReveal key={`${exp.company.en}-${exp.dates}`} delayMs={index * 55}>
                  <div className="relative sm:grid sm:grid-cols-[225px_1fr] md:grid-cols-[255px_1fr]">
                  {/* Left column (desktop): dates + company */}
                  <div className="hidden sm:block sm:pr-8 sm:text-right">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone-400">
                      {exp.dates}
                    </p>
                    <h3 className="mt-1 font-display text-lg leading-snug text-[#f5f3ef]">
                      {exp.company[lang]}
                    </h3>
                  </div>

                  {/* Right column: continuous vertical timeline axis + node + role details */}
                  <div
                    className={`relative pl-7 sm:pl-9 ${isLast ? "pb-0" : "pb-10"}`}
                  >
                    {/* Vertical timeline connector */}
                    {!(isFirst && isLast) && (
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 w-px -translate-x-1/2 bg-white/15 ${
                          isFirst
                            ? "top-[10px] bottom-0"
                            : isLast
                              ? "top-0 h-[10px]"
                              : "top-0 bottom-0"
                        }`}
                      />
                    )}

                    {/* Timeline node */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 -translate-x-1/2 rounded-full ring-4 ring-[#050505] ${
                        isFirst
                          ? "top-[5px] h-2.5 w-2.5 bg-[#f23838]"
                          : "top-[6px] h-2 w-2 bg-[#f5f3ef]"
                      }`}
                    />

                    {/* Mobile-only compact date & company header */}
                    <div className="mb-1.5 sm:hidden">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone-400">
                        {exp.dates}
                      </p>
                      <h3 className="mt-0.5 font-display text-lg leading-snug text-[#f5f3ef]">
                        {exp.company[lang]}
                      </h3>
                    </div>

                    <p className="text-[15px] font-medium leading-snug text-[#f5f3ef]">
                      {exp.role[lang]}
                    </p>

                    <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[#bcb9b2]">
                      {exp.bullets[lang].map((bullet) => (
                        <li key={bullet} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-stone-500"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {!embedded ? (
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
            <Link
              href="/#gallery"
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400 underline decoration-white/25 underline-offset-4 transition hover:text-[#f5f3ef] hover:decoration-[#f23838]"
            >
              ← {zh ? "浏览精选作品墙" : "Explore Selected Works"}
            </Link>
            <Link
              href="/contact"
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400 underline decoration-white/25 underline-offset-4 transition hover:text-[#f5f3ef] hover:decoration-[#f23838]"
            >
              {zh ? "联系方式 →" : "Contact →"}
            </Link>
          </div>
        ) : null}
      </div>

      <OnlineCvModal open={cvOpen} onClose={() => setCvOpen(false)} lang={lang} />
    </div>
  );
}
