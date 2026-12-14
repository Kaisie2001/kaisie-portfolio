"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACT_LINKS } from "@/lib/contactLinks";
import { SocialIcons } from "@/components/SocialIcons";

const EDUCATION = [
  {
    school: {
      en: "The University of Hong Kong",
      zh: "香港大学 (The University of Hong Kong)",
    },
    degree: {
      en: "Master of Digital Urban Management",
      zh: "数字城市管理硕士 (Master of Digital Urban Management)",
    },
    dates: "Sep 2025 – Nov 2026",
    details: {
      en: "GPA 3.72/4.3 · Dissertation: Distinction · Merit-based Scholarship",
      zh: "GPA 3.72/4.3 · 毕业论文获 Distinction · 入学奖学金",
    },
  },
  {
    school: {
      en: "South China University of Technology",
      zh: "华南理工大学 (SCUT)",
    },
    degree: {
      en: "BEng in Urban & Rural Planning (five-year engineering programme)",
      zh: "城乡规划工学学士（五年制工程学位）",
    },
    dates: "Sep 2020 – Jun 2025",
    details: {
      en: "GPA 3.66/4.0 · First-Author ICCREM 2024 · Challenge Cup & WUPENiCity Awards",
      zh: "GPA 3.66/4.0 · ICCREM 2024 一作论文 · 挑战杯 / WUPENiCity 竞赛获奖",
    },
  },
];

const EXPERIENCE = [
  {
    company: {
      en: "Beijing Velobotics Technology",
      zh: "北京酷哇/大熊相关智驾项目 (Beijing Velobotics)",
    },
    role: {
      en: "Product Management Intern (Smart Mobility)",
      zh: "智能出行产品经理实习生",
    },
    dates: "Sep – Dec 2026",
    summary: {
      en: "Reframed low onboard AI guide adoption on autonomous sightseeing vehicles as a first-use interaction barrier; structured deterministic journey states and built Three.js/WebGL + TTS prototypes for engineering handover.",
      zh: "重构自动驾驶观光车 AI 导览首次交互门槛，输出确定性旅程状态机与异常规则，并自建 Three.js/WebGL 与 TTS 原型推动工程对齐。",
    },
  },
  {
    company: { en: "Changan Automobile", zh: "长安汽车" },
    role: {
      en: "Product Planning Intern (Autonomous Mobility)",
      zh: "自动驾驶出行产品规划实习生",
    },
    dates: "Jun – Sep 2026",
    summary: {
      en: "Benchmarked Robotaxi/RoboVan ODD and business models; structured end-to-end PUDO, boarding, and exception service rules; rebuilt a 3-tier AI-assisted NPS taxonomy (~90% validated accuracy across 280+ records).",
      zh: "对标国内外 Robotaxi/RoboVan ODD 与商业模式；梳理上下车与异常接管全流程规则；重构三级 NPS AI 分类流（280+ 条目准确率 ~90%）。",
    },
  },
  {
    company: { en: "Boolv Technology", zh: "Boolv Technology" },
    role: {
      en: "AI Product & Operations Intern",
      zh: "AI 产品与运营实习生",
    },
    dates: "Dec 2025 – May 2026",
    summary: {
      en: "Worked alongside the CEO at an early-stage B2C AI-video startup; owned Message Notification specifications and shipped an SEO landing-page prototype.",
      zh: "直接协同早期 B2C AI 视频初创公司 CEO 推进竞品与转化方案，负责消息通知 PRD 规范并落地 SEO 着陆页原型。",
    },
  },
  {
    company: { en: "TEC-DO Technology", zh: "钛动科技 (TEC-DO)" },
    role: {
      en: "Media Operations Intern (Data & Issue Resolution)",
      zh: "海外媒体运营实习生（数据与问题闭环）",
    },
    dates: "Jun – Aug 2025",
    summary: {
      en: "Monitored overseas B2B advertising performance and anomalies, partnering with QA and engineering teams across root-cause verification and closure.",
      zh: "监控海外 B2B 广告投放异常波动，协同运营、QA 与研发团队完成根因定位与闭环修复。",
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
    summary: {
      en: "Led field surveys, spatial data collection, and heritage documentation for Yaohua Street and Huangpu District conservation projects; analysed resident questionnaires with Excel modelling.",
      zh: "参与耀华大街与黄埔区历史保护项目实地调研与空间建库，并用 Excel 建模分析居民问卷，形成规划汇报材料。",
    },
  },
];

const SKILLS = [
  {
    label: { en: "Spatial & Urban Analytics", zh: "空间智能与城市分析" },
    items:
      "ArcGIS Pro · Network Analyst · Google Earth Engine · sDNA · GWR / OLS · Local Moran's I · 2SFCA · QGIS",
  },
  {
    label: { en: "Data, ML & Prototyping", zh: "数据科学、机器学习与原型工程" },
    items:
      "Python (GeoPandas, Scikit-learn, NetworkX) · Next.js / React · TypeScript · Three.js / WebGL · SQL · SPSS · AI Workflows",
  },
  {
    label: { en: "Planning, ESG & Design", zh: "规划设计、ESG 与研究" },
    items:
      "Urban Regeneration · Mobility Benchmarking · ISO 14067 / BEAM Plus LCA · AutoCAD · Rhino · Revit · NVivo",
  },
  {
    label: { en: "Languages", zh: "语言能力" },
    items: "English (Fluent) · Cantonese (Fluent) · Mandarin (Native) · Japanese (JLPT N2)",
  },
];

export function ResumeView() {
  const { lang } = useLanguage();
  const zh = lang === "zh";

  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-[#f7f6f3] text-stone-800">
      <div className="mx-auto max-w-4xl px-6 py-14 sm:py-20" lang={zh ? "zh-CN" : "en"}>
        {/* Top split profile card — inspired by the reference site's crisp Resume layout */}
        <section className="grid overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm sm:grid-cols-[280px_1fr]">
          <div className="relative bg-stone-100">
            <img
              src="/images/hero/cassy-portrait.png"
              alt="Cassy Wu (Kaixin Wu)"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-between bg-[#1c1d1b] p-7 text-[#f5f3ef] sm:p-9">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#f23838]">
                {zh ? "AI 解决方案 · 空间智能 · 智慧城市" : "AI SOLUTIONS · SPATIAL INTELLIGENCE · SMART CITY"}
              </p>
              <h1 className="mt-2 font-display text-3xl font-normal tracking-tight text-white sm:text-4xl">
                Cassy Wu (Kaixin Wu)
              </h1>
              <p className="mt-1.5 text-sm text-stone-300">
                {zh
                  ? "香港大学数字城市管理硕士 (Distinction) · 华南理工城乡规划工学士"
                  : "The University of Hong Kong · MSc Digital Urban Management (Distinction)"}
              </p>

              <dl className="mt-6 grid gap-3 border-t border-white/10 pt-5 text-xs sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-400">
                    {zh ? "邮箱" : "Email"}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={CONTACT_LINKS.email}
                      className="text-stone-100 underline decoration-white/25 underline-offset-4 hover:text-[#f23838]"
                    >
                      {CONTACT_LINKS.emailDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-400">
                    {zh ? "电话 / 地点" : "Phone · Location"}
                  </dt>
                  <dd className="mt-1 text-stone-100">
                    {CONTACT_LINKS.phone} · Hong Kong (IANG)
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <SocialIcons variant="dark" />
              <div className="flex flex-wrap gap-2">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-stone-900 transition hover:bg-[#f23838] hover:text-white"
                >
                  {zh ? "综合简历 PDF" : "Main CV PDF"} ↗
                </a>
                <a
                  href="/resume-smart-city.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-stone-200 transition hover:border-white"
                >
                  {zh ? "空间/规划版 CV" : "Smart City CV"} ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Short, focused "Who I Am" */}
        <section className="mt-14 border-t border-stone-200 pt-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400">
            {zh ? "我是谁" : "A Bit About Me"}
          </p>
          <h2 className="mt-2 font-display text-2xl font-normal tracking-tight text-stone-900 sm:text-3xl">
            {zh
              ? "受过物理城市设计的训练，同时用数字与 AI 原型解决问题。"
              : "Trained to design physical cities, wired to build digital solutions."}
          </h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-stone-700 sm:text-base">
            {zh
              ? "我本科毕业于华南理工大学城乡规划专业（五年制工学士），研究生以 Distinction 毕业于香港大学数字城市管理专业。过去几年里，我一边做城市空间计量、ESG 碳治理与交通网络研究，一边在自动驾驶与 AI 创业团队里把模糊问题拆成状态逻辑与可交互的 Next.js / Three.js 原型。我在香港工作与生活（IANG），希望能用这种跨界能力连接城市系统与真实可用的产品。"
              : "I hold a five-year BEng in Urban & Rural Planning from SCUT and an MSc in Digital Urban Management (Distinction) from HKU. My work sits at the intersection of spatial intelligence, sustainable urban systems, and AI prototyping—combining GIS, machine learning, and urban research with hands-on product design and Three.js / Next.js engineering in Hong Kong (IANG holder)."}
          </p>
        </section>

        {/* Education */}
        <section className="mt-14 border-t border-stone-200 pt-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400">
            {zh ? "教育背景" : "Education"}
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div
                key={edu.school.en}
                className="rounded-xl border border-stone-200/90 bg-white p-6"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone-400">
                  {edu.dates}
                </p>
                <h3 className="mt-2 font-display text-xl text-stone-900">
                  {edu.school[lang]}
                </h3>
                <p className="mt-1 text-sm font-medium text-stone-700">
                  {edu.degree[lang]}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-stone-500">
                  {edu.details[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mt-14 border-t border-stone-200 pt-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400">
            {zh ? "核心技能" : "Skills & Tools"}
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {SKILLS.map((group) => (
              <div
                key={group.label.en}
                className="rounded-xl border border-stone-200/90 bg-white p-5"
              >
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone-500">
                  {group.label[lang]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-800">
                  {group.items}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Work Experience */}
        <section className="mt-14 border-t border-stone-200 pt-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400">
            {zh ? "工作与实习经历" : "Work Experience"}
          </p>
          <div className="mt-6 space-y-6">
            {EXPERIENCE.map((exp) => (
              <div
                key={`${exp.company.en}-${exp.dates}`}
                className="rounded-xl border border-stone-200/80 bg-white p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl text-stone-900">
                    {exp.company[lang]}
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone-400">
                    {exp.dates}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-stone-700">
                  {exp.role[lang]}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {exp.summary[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer links */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-8">
          <Link
            href="/#gallery"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-600 underline decoration-stone-300 underline-offset-4 transition hover:text-stone-900"
          >
            ← {zh ? "浏览精选作品墙" : "Explore Selected Works"}
          </Link>
          <Link
            href="/contact"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-600 underline decoration-stone-300 underline-offset-4 transition hover:text-stone-900"
          >
            {zh ? "联系方式 →" : "Contact →"}
          </Link>
        </div>
      </div>
    </div>
  );
}
