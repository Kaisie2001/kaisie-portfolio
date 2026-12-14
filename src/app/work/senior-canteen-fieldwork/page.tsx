import type { Metadata } from "next";
import {
  StoryMapTemplate,
  type StoryMapContent,
} from "@/components/work/StoryMapTemplate";

export const metadata: Metadata = {
  title:
    "Senior Dining Halls Fieldwork & Heritage Conservation — StoryMap Presentation",
  description:
    "WUPENiCity Third Prize urban fieldwork investigating senior dining halls & cross-generational consumerism in Guangzhou, paired with GZPI historic conservation field documentation.",
};

const CONTENT: StoryMapContent = {
  number: "09",
  year: "2023–2024",
  domain: {
    en: "Urban Fieldwork & Heritage Conservation · SCUT & GZPI",
    zh: "城市实地调研与历史保育 · 大创国奖 & 广州规划院",
  },
  title: {
    en: "Senior Dining Halls Accessibility Fieldwork & Historic District Survey",
    zh: "广州长者饭堂跨代消费实地调研 & 历史文化街区保育（GZPI）",
  },
  subtitle: {
    en: "Empirical urban investigation separated cleanly from design studios: combining GIS spatial distribution, 160+ surveys, NVivo interviews across 13 typical Senior Dining Halls, and GZPI heritage inventory work.",
    zh: "从设计板块独立拆分的实证研究专题：围绕“年轻人打卡长者饭堂”现象开展广州中心四区空间分布核算、160+ 问卷与 26 组深度访谈 NVivo 编码，并联合 GZPI 历史名城院完成街区保育建库。",
  },
  role: {
    en: "National Student Research Lead · GZPI Planning Intern",
    zh: "国家级大创第一负责人 · 广州市城市规划院实习生",
  },
  methods:
    "GIS Spatial Mapping · Field Surveys (n = 160+) · Semi-Structured Interviews · NVivo Sentiment Coding",
  outcome: {
    en: "WUPENiCity International 3rd Prize & GZPI Heritage Conservation Database",
    zh: "获 WUPENiCity 国际城市规划竞赛三等奖及广州规划院历史建筑调查台账",
  },
  coverMedia: {
    src: "/images/projects/senior-canteen-distribution.png",
    alt: {
      en: "GIS spatial distribution of Senior Dining Halls across central Guangzhou districts",
      zh: "广州中心城区长者饭堂设施 GIS 空间网络分布图",
    },
    lightMat: false,
    fit: "contain",
  },
  actions: [
    {
      label: { en: "Download Undergrad Portfolio PDF", zh: "下载本科完整作品集 PDF" },
      href: "/docs/undergrad-urban-design-portfolio.pdf",
      external: true,
      primary: true,
    },
  ],
  executiveSummary: {
    heading: {
      en: "Cross-Generational Policy Tension Inside Public Elderly Canteens",
      zh: "当青年“养生蹭饭潮”遇上财政补贴长者饭堂：福利公平与可持续运营实证",
    },
    paragraphs: [
      {
        en: "Since 2016, Guangzhou expanded from 184 to over 1,274 Senior Dining Halls (SDHs). Around 2023–2024, young professionals increasingly flocked to SDHs on social media in pursuit of affordable, nutritious meals — testing subsidy rules and spatial capacity for vulnerable seniors.",
        zh: "自 2016 年 184 家增至 2024 年超 1,274 家，广州长者饭堂网络持续扩张。而“年轻人打卡长者饭堂”的新现象打破了单一福祉客群边界：既带来了潜在商业化造血机会，也冲击着长者就餐排队、口味适配与空间舒适度。",
      },
      {
        en: "Paired alongside my internship at Guangzhou Urban Planning & Design Survey Research Institute (GZPI) Historic Conservation Team, this page consolidates my hands-on field survey and policy-grounded urban evidence work.",
        zh: "本专题将这段获奖实地调研与我在广州市城市规划勘测设计研究院（GZPI）名城所的历史街区建筑实地普查一并梳理，展现田野调查与定量定性混合方法功底。",
      },
    ],
    stats: [
      {
        value: "1,274+",
        label: { en: "Guangzhou Senior Dining Halls (2024)", zh: "广州全市长者饭堂总规模（2024）" },
      },
      {
        value: "160 + 26",
        label: { en: "Valid Surveys & NVivo Depth Interviews", zh: "份问卷调查与青年/运营方深访" },
      },
      {
        value: "3rd Prize",
        label: { en: "WUPENiCity International Award", zh: "WUPENiCity 国际调研竞赛三等奖" },
      },
    ],
    sideMedia: {
      src: "/images/projects/fieldwork-policy-models.png",
      alt: {
        en: "Growth of Guangzhou Senior Dining Halls and tripartite subsidy operation models",
        zh: "广州长者饭堂 2016–2024 数量增长、供给模式及三方补贴机制图解",
      },
      caption: {
        en: "Institutional landscape: 6 operational models, tripartite subsidies, and 2016–2024 facility growth across Guangzhou.",
        zh: "制度图谱：六类助餐运营模式与市区—运营机构—配送环节财政补贴机制梳理。",
      },
      lightMat: true,
    },
  },
  chapters: [
    {
      id: "ch1-methodology-distribution",
      number: "01",
      title: {
        en: "Mixed-Methods Fieldwork Architecture & Typical Site Typology",
        zh: "“GIS 空间锁定 × 问卷量表 × NVivo 编码”混合调研架构",
      },
      subtitle: {
        en: "Stratified case selection spanning street-level social-work canteens and marketized commercial hubs in Yuexiu, Liwan, Haizhu, and Tianhe.",
        zh: "按运营商业化开放度梯度，抽取庆年、凉亭坊、三眼井等 13 处典型长者饭堂开展对照观测。",
      },
      sidecarSlides: [
        {
          id: "f-framework",
          badge: { en: "Research Framework", zh: "研究框架" },
          heading: {
            en: "Three Perspectives: Elderly Users, Young Diners & Operators",
            zh: "三重视角对照：长者满意度、青年动机与饭堂盈亏路径",
          },
          narrative: [
            {
              en: "Built a 4-stage analytical framework uniting online public-cognition surveys, GIS catchment mapping of central districts, on-site observation across stratified SDH venues, and NVivo text sentiment coding.",
              zh: "建立四阶段实证框架：以网络认知问卷把握社会态度，用 GIS 盘点中心四区站点区位，再入驻典型门店采集三方访谈并用 NVivo 编码提取情感网络。",
            },
          ],
          caption: {
            en: "Four-stage research methodology integrating GIS spatial mapping, questionnaires, and NVivo coding.",
            zh: "串联问卷、GIS、深访与 NVivo 文本编码的研究全流程框架图。",
          },
          media: {
            src: "/images/projects/fieldwork-framework.png",
            alt: {
              en: "Four-stage fieldwork analytical framework chart",
              zh: "长者饭堂调研四阶段方法框架图",
            },
            lightMat: true,
          },
        },
        {
          id: "f-distribution",
          badge: { en: "Case Matrix", zh: "三类典型样本对照" },
          heading: {
            en: "Mapping Commercial Openness vs. Public Welfare Priority",
            zh: "商业开放度梯度对照（凉亭坊 / 三眼井 / 庆年）",
          },
          narrative: [
            {
              en: "Contrasted semi-open community halls paired with social work stations (Liangtingfang, Sanyanjing) against heavily marketized street-front venues (Qingnian) using Likert satisfaction scales and kernel density mapping.",
              zh: "对比嵌入式社区社工站助餐点与高商业化临街市场化助餐点，通过设施密度核密度图、点位空间映射及各维度评分对照，定位运营分化机制。",
            },
          ],
          caption: {
            en: "GIS kernel density, case comparison matrix, and age-friendliness scoring.",
            zh: "研究区域核密度、典型饭堂运营属性对比及多维指标测度表。",
          },
          media: {
            src: "/images/projects/senior-canteen.png",
            alt: {
              en: "Kernel density, site typology comparison, and case metrics of Guangzhou Senior Dining Halls",
              zh: "广州长者饭堂点位核密度与典型门店运作评估对照图",
            },
            lightMat: true,
          },
        },
      ],
    },
    {
      id: "ch2-sentiment-gzpi",
      number: "02",
      title: {
        en: "Sentiment Findings, Policy Levers & GZPI Heritage Conservation",
        zh: "NVivo 情感网络分析、分级治理策略与 GZPI 历史保护",
      },
      subtitle: {
        en: "Translating qualitative interviews into sustainable operating models alongside GZPI historic architecture fieldwork.",
        zh: "用量化动机与情感拓扑揭示代际共存条件，并结合 GZPI 名城所历史街区建筑建库呈现完整一线田野履历。",
      },
      sidecarSlides: [
        {
          id: "f-sentiment",
          badge: { en: "NVivo & Survey Data", zh: "访谈动机与情感节点" },
          heading: {
            en: "84.62% Youth Seek 'Healthy Meals', Yet Space Congestion Divides Trust",
            zh: "84.62% 青年源于“饮食健康”，高商业化饭堂反致长者风味评分下滑",
          },
          narrative: [
            {
              en: "Contrary to stereotypes that young diners only hunt cheap deals, 84.62% prioritize nutritional trust and hygiene, followed by commuting convenience (57.69%).",
              zh: "深度访谈显示 84.62% 青年选择长者饭堂的首要动机是“少油盐更健康”，而非单纯贪图便宜；57.69% 看重与居住或办公点的贴近便利性。",
            },
            {
              en: "However, NVivo node clustering warns that over-commercialized SDHs (e.g., Qingnian) experience noise, queuing pressure, and taste drift—hurting elderly price & flavor scores unless off-peak time windows or zone segregation are enforced.",
              zh: "NVivo 节点拓扑进一步揭示：当高商业化站点过度迎合大众客流后，噪声与排队拥挤拉低了长者对菜品适宜度（3.42）和性价比的评价，亟须“错峰分流 + 社区公益空间共融”分级策略。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "Primary Youth Driver", zh: "青年光顾首要动机" },
              outcome: { en: "84.62% Healthy Diet", zh: "84.62% 追求饮食健康" },
              tone: "sky",
            },
            {
              prompt: { en: "Commercialization Tradeoff", zh: "过度商业化痛点" },
              outcome: { en: "Noise & Menu Drift Risk", zh: "噪声拥挤 + 老年口味流失" },
              tone: "accent",
            },
          ],
          caption: {
            en: "Customer satisfaction radar, NVivo emotion graph, and youth vs. elderly willingness matrix.",
            zh: "三座典型饭堂满意度柱状图、NVivo 情感共现图谱及青年意愿对比。",
          },
          media: {
            src: "/images/projects/fieldwork-sentiment-stats.png",
            alt: {
              en: "Customer satisfaction bars, NVivo sentiment node graph, and youth motivation statistics",
              zh: "长者满意度评估、NVivo 情感网络及青年访谈动机统计图",
            },
            lightMat: true,
          },
        },
        {
          id: "f-gzpi-link",
          badge: { en: "GZPI Conservation Practice", zh: "GZPI 历史保育联动" },
          heading: {
            en: "Grounded Urban Documentation in Historic Cantonese Streets",
            zh: "GZPI 名城所实习：将田野测绘与政策规程落入历史街区保护台账",
          },
          narrative: [
            {
              en: "At Guangzhou Urban Planning & Design Survey Research Institute (GZPI), I conducted field surveys, heritage building inventory verification, and analytical mapping for Guangzhou historic districts — applying the exact same rigorous on-site documentation discipline practiced in this national research award.",
              zh: "在广州市城市规划勘测设计研究院（GZPI）名城保护团队实习期间，参与历史文化街区逐栋踏勘、风貌建筑建库校核与保护图则汇报，与本调研同样强调一手数据与现场核查的一丝不苟。",
            },
          ],
          caption: {
            en: "Spatial distribution map anchoring central-district Senior Dining Hall typologies inspected on foot.",
            zh: "中心城区实地踏勘点位网络总图。",
          },
          media: {
            src: "/images/projects/senior-canteen-distribution.png",
            alt: {
              en: "Central Guangzhou senior dining hall field investigation distribution network",
              zh: "广州中心城区实地踏勘长者饭堂分布与联系网络",
            },
            lightMat: false,
          },
        },
      ],
    },
  ],
  conclusion: {
    number: "03",
    heading: {
      en: "Sustainable Operating Recommendations & Research Impact",
      zh: "分级可持续运营建议与城市调研价值沉淀",
    },
    media: {
      src: "/images/projects/senior-canteen.png",
      alt: {
        en: "Senior Dining Halls field synthesis board",
        zh: "长者饭堂实地调研综合图表",
      },
      caption: {
        en: "Policy-ready insights connecting spatial equity, tiered meal pricing, and off-peak community sharing.",
        zh: "衔接空间公平、阶梯助餐定价与分时共融治理的政策落地方案。",
      },
      lightMat: true,
    },
    takeaways: [
      {
        title: {
          en: "Segmented Time-Slot & Tiered Pricing Governance",
          zh: "错峰就餐机制 + 差异化分级定价",
        },
        body: {
          en: "Reserve peak senior dining hours (e.g., 11:00–12:00 / 17:00–18:00) exclusively for 60+ priority service while channeling young office diners into staggered windows at non-subsidized market prices that cross-subsidize community kitchen operations.",
          zh: "高峰时段优先保障 60+ 长者无障碍座位与低盐软食供应，并向周边白领开放错峰不补贴餐段，将年轻消费流水反哺社区公益食堂现金流。",
        },
      },
      {
        title: {
          en: "Co-Locating Canteens with Social Work Platforms",
          zh: "“长者饭堂 + 社工站”嵌入式复合供给优于纯商业拓展",
        },
        body: {
          en: "Venues integrated with neighborhood social-work stations achieved significantly higher spiritual well-being and activity satisfaction than profit-driven commercial outlets.",
          zh: "嵌入社工服务平台的站点在精神归属感与活动满意度上显著优于单纯外包商业化的餐饮门面。",
        },
      },
      {
        title: {
          en: "From Grassroots Field Surveys to Urban AI Reasoning",
          zh: "一线田野观察塑就后续空间分析与产品同理心",
        },
        body: {
          en: "Interviewing vulnerable elders, restaurant operators, and young renters firsthand taught me how to extract structured policy truth from messy human reality.",
          zh: "直面独居长者、食堂运营方与青年租客的一手访谈训练，为后来精准提取城市设施选址特征及构建“能听懂生活上下文”的 AI 系统奠定了同理心基石。",
        },
      },
    ],
  },
  references: [
    "Wu, K. et al. (2024). Survey on the Use and Operation of Senior Dining Halls Under Cross-Generational Consumerism — WUPENiCity International 3rd Prize.",
    "Guangzhou Civil Affairs Bureau (2016–2024). Senior Meal Assistance Network Policy & Tripartite Subsidy Framework.",
    "GZPI Heritage Conservation Internship (2023): Historic District Architecture Survey & Conservation Inventory.",
  ],
};

export default function SeniorCanteenFieldworkPage() {
  return <StoryMapTemplate content={CONTENT} />;
}
