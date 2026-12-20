"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACT_LINKS } from "@/lib/contactLinks";
import { SocialIcons } from "@/components/SocialIcons";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const EDUCATION_SUMMARY = {
  en: [
    {
      school: "HKU",
      line: "Master of Digital Urban Management, Urban Technology and Analytics (Sep 2025 – Nov 2026)",
    },
    {
      school: "SCUT",
      line: "Bachelor of Engineering in Urban and Rural Planning (Sep 2020 – Jun 2025)",
    },
  ],
  zh: [
    { school: "香港大学", line: "数字城市管理硕士，城市技术与分析方向（2025.09 – 2026.11）" },
    { school: "华南理工大学", line: "城乡规划工学学士（2020.09 – 2025.06）" },
  ],
};

const EXPERIENCE = [
  {
    company: {
      en: "Velobotics",
      zh: "智行者科技有限公司",
    },
    role: {
      en: "Product Management Intern · Onboard AI Guide",
      zh: "产品经理实习生",
    },
    dates: "Sep – Dec 2026",
    bullets: {
      en: [
        "Visitor research · Operating data showed that few visitors used the AI guide on driverless sightseeing vehicles. I looked at what might stop them from trying it and what would draw them in. I designed a game where the guide would invite visitors to explore each point of interest as they approached it.",
        "Character and voice design · Designed the guide’s appearance, personality and voice interactions. Created seven facial expressions for use during the tour and experimented with different voices and intonation in MiniMax TTS to see how well they conveyed each emotion.",
        "Prototyping and testing · Built a ten-stop interactive tour of Yuanmingyuan in Three.js and WebGL. Defined what would trigger each interaction and how the guide’s voice and facial expressions would work together. The engineering team implemented the character and interactions I designed. I then joined the team for in-vehicle testing.",
      ],
      zh: [
        "产品体验与需求分析： 基于无人观光车现场运营数据，分析 AI 导览使用率偏低的原因，围绕首次使用障碍与游客参与意愿，设计基于地理位置触发的探索式游戏化游览体验及主动交互策略。",
        "多模态 AI 交互设计： 负责 AI 角色形象、人格及语音交互设计，基于巡游场景构建 7 类情绪表情体系，结合 MiniMax TTS 开展音色、语调及情绪表达实验。",
        "产品原型与落地： 使用 Three.js / WebGL 搭建圆明园 10 站互动导览原型，设计场景触发与语音、表情联动逻辑。AI 角色及交互方案获研发团队采纳，完成开发并开展实车测试。",
      ],
    },
  },
  {
    company: {
      en: "Changan Automobile",
      zh: "长安汽车",
    },
    role: {
      en: "Product Planning Intern · Experience Design",
      zh: "产品部·体验设计室｜产品规划实习生",
    },
    dates: "Jun – Sep 2026",
    bullets: {
      en: [
        "Product planning · Contributed to early planning for Robotaxi and RoboVan services. Compared competitors’ technology choices, operational design domains (ODDs), business models and partnerships to identify gaps in capabilities and potential uses for each service.",
        "Product requirements · Defined how passengers would find, board and exit a Robotaxi, and what the cabin monitoring system needed to do. Researched hardware options for cabin monitoring, mapped vehicle functions in a swimlane diagram and wrote two product requirements documents for the team to review.",
        "Driver feedback · Redesigned the three-level system used to categorise issues in NPS surveys about driver assistance features. Refined the AI prompts and classification process, then manually checked over 280 responses. The AI classified about 90% of the reviewed sample correctly.",
      ],
      zh: [
        "产品规划与竞品研究： 参与 Robotaxi 与 RoboVan 早期产品规划，围绕技术路线、运行设计域（ODD）、商业模式及合作生态开展竞品研究，识别产品能力差距与潜在应用场景。",
        "产品需求与功能设计： 负责 Robotaxi 寻车、上下车及座舱监控功能的需求设计，开展座舱监控硬件方案调研，绘制产品能力泳道图，独立撰写 PRD 并交付团队用于产品评审。",
        "AI 应用与用户反馈分析： 针对原有智驾 NPS 分类体系的局限性，重新设计三级问题分类体系，优化 Prompt 及 AI 自动分类流程，人工复核 280+ 条用户反馈，分类准确率约 90%。",
      ],
    },
  },
  {
    company: {
      en: "Boolv",
      zh: "布尔量科技（Boolv）",
    },
    role: {
      en: "AI Product & Operations Intern · AI Video SaaS",
      zh: "AI 产品与运营实习生 · AI 视频订阅服务",
    },
    dates: "Dec 2025 – May 2026",
    bullets: {
      en: [
        "AI video creation · Evaluated Kling, Jimeng and Sora, comparing the videos they produced and how easy they were to use. For Temvideo, an AI video subscription service for overseas markets, I identified steps that slowed users down. The team adopted my suggestions to shorten the process and simplify the layout.",
        "Product design and prototyping · Wrote the requirements for video generation notifications, specifying when to notify users, how to handle changes in status and what to do when something went wrong. Designed the interactions in Figma and built a working front-end demo with Cursor for the engineering team.",
        "User acquisition · Compared how much traffic two products received and where it came from to understand why their customer acquisition results differed. Researched keywords, planned the content and designed an SEO landing page, then worked with the team to prepare it for launch.",
        "Customer support · Answered emails in English from overseas users about subscriptions, refunds, account management and product features. Helped users troubleshoot failed video generation requests and guided them through the product.",
      ],
      zh: [
        "AI 产品体验优化： 围绕海外 AI 视频生成 SaaS 产品 Temvideo，开展可灵、即梦、Sora 等竞品研究及生成效果评估，分析视频创作链路中的交互阻碍，提出操作路径优化及页面精简方案并获团队采纳。",
        "产品设计与原型开发： 独立完成视频生成消息通知功能 PRD，设计消息触发机制、状态流转及异常处理逻辑；使用 Figma 进行交互设计，并借助 Cursor 实现前端交互 Demo，交付研发团队。",
        "用户增长与数据分析： 独立分析公司两款产品的用户流量及渠道结构差异，探索获客表现差异的原因；负责 SEO 落地页关键词研究、内容架构及页面设计，协同团队推进上线。",
        "海外用户运营： 通过英文邮件处理海外用户的订阅退款、账户管理、生成失败及功能咨询等问题，提供产品使用指导。",
      ],
    },
  },
  {
    company: {
      en: "TEC-DO",
      zh: "钛动科技（TEC-DO）",
    },
    role: {
      en: "Media Operations Intern · B2B Advertising",
      zh: "泛 MTC 部 · 媒介运营实习生",
    },
    dates: "Jun – Aug 2025",
    bullets: {
      en: [
        "Advertising operations · Worked with the business development team to process around 200 to 300 top-ups a day for overseas advertising accounts. Some transactions reached five figures in US dollars. Checked account details, top-up amounts and balances against payment records.",
        "Usability and testing · Reported performance and usability issues in the internal advertising platform. Worked with QA and engineering to test the updated features and check whether the fixes resolved the issues.",
      ],
      zh: [
        "广告业务运营： 对接内部 BD 团队，日均处理约 200–300 笔海外广告账户充值业务，单笔金额最高达万美元级，负责客户账户、充值金额、余额及付款凭证的核对。",
        "系统体验与测试： 识别并反馈内部广告管理平台的性能及操作体验问题，协同 QA 与研发团队参与系统优化后的功能测试及问题复查。",
      ],
    },
  },
  {
    company: {
      en: "Guangzhou Urban Planning & Design Survey Research Institute",
      zh: "广州市城市规划勘测设计研究院",
    },
    role: {
      en: "Planning Intern · Yongning development plan",
      zh: "城市规划实习生 · 规划一所 · 永宁街道总体规划",
    },
    dates: "Sep – Dec 2023",
    bullets: {
      en: [
        "Industry research · Collected company records from Qichacha and used GIS to map the local mix of industries and the distribution of businesses. Traced the motorcycle supply chain from suppliers to retailers, identified gaps and compared Yongning with similar districts.",
        "Local development strategy · Based on Yongning’s industrial strengths and local resources, I proposed a shift towards smart manufacturing, motorcycle tours for visitors and a new commercial hub. Helped write the research report and took part in a review of the proposals with local officials.",
      ],
      zh: [
        "行业研究与数据分析： 通过企查查采集区域企业数据，结合GIS分析企业分布与产业结构，梳理摩托车产业上下游链条，识别产业链缺口并开展标杆区域对比研究。",
        "产业发展策略： 结合区域资源与产业基础，提出传统制造业智能化转型、摩托车体验式文旅及商业集聚区建设方案，参与研究报告撰写及政府部门方案评审。",
      ],
    },
  },
  {
    company: {
      en: "Guangzhou Urban Planning & Design Survey Research Institute",
      zh: "广州市城市规划勘测设计研究院",
    },
    role: {
      en: "Planning Intern · Yaohua Street renewal",
      zh: "城市规划实习生 · 历史文化名城所 · 耀华大街更新",
    },
    dates: "Jun – Aug 2023",
    bullets: {
      en: [
        "Heritage conservation · Surveyed the historic district, photographed the buildings and recorded their basic features. Helped develop proposals to repair and improve the façades along Yaohua Street.",
      ],
      zh: [
        "城市更新与建筑保护： 负责历史街区现场踏勘、建筑影像记录及基础信息采集，参与沿街建筑立面整饰与更新方案设计。",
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
                  ? "Kathy Wu（吴凯欣）出海生活照"
                  : "Kathy Wu (Kaixin Wu)"
              }
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-between p-7 text-[#f5f3ef] sm:p-9">
            <div>
              <NameHeading className="font-display text-3xl font-normal tracking-tight text-[#f5f3ef] sm:text-4xl">
                Kathy Wu (Kaixin Wu)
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

            <div className="mt-7 border-t border-white/10 pt-5">
              <SocialIcons variant="dark" />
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
                    href="/playground?view=photography"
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
                    href="/playground?view=photography"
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
    </div>
  );
}
