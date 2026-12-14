import type { Metadata } from "next";
import { CaseStudyTemplate, type CaseStudyContent } from "@/components/work/CaseStudyTemplate";

export const metadata: Metadata = {
  title: "Urban Renewal, Intergenerational Community & Fieldwork — SCUT & GZPI",
  description:
    "Undergraduate urban design portfolio (Guangzhou West Railway Station renewal, intergenerational co-living community), WUPENiCity Senior Canteen fieldwork, and GZPI heritage conservation.",
};

const CONTENT: CaseStudyContent = {
  number: "07",
  year: "2023–2024",
  domain: {
    en: "Urban Design & Heritage Conservation · SCUT & GZPI",
    zh: "城市更新设计与历史保护 · 华南理工 & 广州规划院",
  },
  title: {
    en: "Industrial Railway Renewal, Intergenerational Community & Senior Canteen Fieldwork",
    zh: "广州西站铁路更新、代际共居社区设计与长者饭堂调研（含 GZPI 实习）",
  },
  subtitle: {
    en: "Physical spatial design and empirical field surveys across Guangzhou—demonstrating core architectural drafting, masterplanning, and stakeholder research fundamentals.",
    zh: "系统展现物理空间设计、城市更新规划与实地调研基本功：包含工业铁路廊道更新、立体人车分流社区设计、WUPENiCity 竞赛三等奖研究及广州规划院历史保护实习。",
  },
  role: {
    en: "Lead Designer & National Innovation Project Lead · GZPI Planning Intern",
    zh: "主创设计师 & 大创国家级项目负责人 · 广州城市规划院实习生",
  },
  methods: "ArcGIS · AutoCAD · Rhino · Blender / D5 · NVivo Qualitative Coding · Excel Survey Modelling",
  outcome: {
    en: "WUPENiCity International Third Prize; GZPI Heritage Database & Policy Reports",
    zh: "获 WUPENiCity 国际竞赛三等奖；完成 GZPI 耀华大街与黄埔区历史保护调研数据库与汇报",
  },
  heroFigure: {
    src: "/images/projects/urban-renewal-cover.png",
    alt: {
      en: "Axonometric urban renewal masterplan along abandoned railway near Guangzhou West Station",
      zh: "广州西站废弃铁路沿线城市更新轴测与空间节点设计",
    },
    caption: {
      en: "Guangzhou West Station abandoned freight corridor regeneration: linking heritage industrial nodes, over-railway skybridges, and linear civic parks.",
      zh: "广州西站废弃货运铁路片区城市更新：通过跨铁路连廊与线性绿廊串联历史工业遗产节点与社区公共空间。",
    },
  },
  actions: [
    {
      label: { en: "Download Undergrad Portfolio PDF", zh: "下载本科完整作品集 PDF" },
      href: "/docs/undergrad-urban-design-portfolio.pdf",
      external: true,
      primary: true,
    },
  ],
  sections: [
    {
      number: "01",
      title: {
        en: "Urban Renewal Along Abandoned Railway Lines (Guangzhou West Station)",
        zh: "01 城市更新：广州西站废弃铁路“明暗折叠”再生设计",
      },
      paragraphs: [
        {
          en: "Evaluated 7 railway segments via a multi-criteria Development Potential Assessment Model across cultural tourism, transportation, and public-realm indices. Introduced the 'Dark/Light Folds' strategy—healing rail-severed neighbourhoods with acoustic-buffered skybridges, adaptive warehouse reuse, and detachable modular rail-car pods.",
          zh: "构建涵盖文旅、交通、生态、空间与线性连接度的开发潜力评价模型，对铁路沿线七大区段进行定量评估；进而提出“明暗折叠”更新策略，通过跨铁天桥缝合割裂街区、改造低效仓储，并植入可拼装列车功能模块。",
        },
      ],
      figures: [
        {
          src: "/images/projects/urban-renewal-plan.png",
          alt: {
            en: "Masterplan of Guangzhou West Railway Station renewal",
            zh: "广州西站铁路片区更新总平面图",
          },
          caption: {
            en: "Site masterplan integrating riverside promenade, leisure corridor, railway museum, and creative clusters.",
            zh: "融合滨水漫步道、休闲绿廊、广茂货运文化博物馆与创意产业园区的总平面设计。",
          },
        },
      ],
    },
    {
      number: "02",
      title: {
        en: "Intergenerational Future Community Design (Tianhe University Cluster)",
        zh: "02 住区设计：天河高校圈代际共居未来社区",
      },
      paragraphs: [
        {
          en: "Addressed co-located elderly isolation and youth housing pressure through demographic projections, questionnaire analysis, a car-free surface plaza (-1F residential road / -2F through traffic), and flexible 21.7–65.3 m² galvanized-steel modular co-living units.",
          zh: "针对高密度高校周边老龄化孤独与青年居住压力，结合人口结构预测与问卷分析，设计地面无车化（负一层住区交通、负二层过境交通）立体交通体系及 21.7–65.3 m² 轻钢模块化代际共居户型。",
        },
      ],
      figures: [
        {
          src: "/images/projects/urban-community.png",
          alt: {
            en: "Axonometric rendering of intergenerational future community",
            zh: "代际共居未来社区立体剖透视与轴测图",
          },
        },
      ],
    },
    {
      number: "03",
      title: {
        en: "Senior Canteen Fieldwork (WUPENiCity Third Prize) & GZPI Internship",
        zh: "03 实地调研：长者饭堂跨代消费研究（WUPENiCity 三等奖）与 GZPI 实习",
      },
      paragraphs: [
        {
          en: "Surveyed 5 typical Senior Dining Halls across central Guangzhou, combining GIS 10–15 min living-circle accessibility with 160 online surveys, 26 youth interviews, and NVivo emotion coding to propose a sustainable time-sharing model. During my internship at Guangzhou Urban Planning & Design Survey Research Institute (GZPI), I also led heritage documentation and resident questionnaire modelling for Yaohua Street and Huangpu District conservation projects.",
          zh: "实地调研广州中心城区 5 座典型长者饭堂，结合 GIS 10–15 分钟生活圈可达性、160 份问卷、26 份青年深访与 NVivo 情感编码提出可持续分时运营方案（获 WUPENiCity 国际三等奖）。并在广州市城市规划勘测设计研究院（GZPI）实习期间参与耀华大街及黄埔区历史保护实地踏勘与数据建库。",
        },
      ],
      figures: [
        {
          src: "/images/projects/senior-canteen.png",
          alt: {
            en: "GIS spatial distribution and accessibility matrix of Guangzhou Senior Dining Halls",
            zh: "广州长者饭堂空间分布、覆盖度与选址矩阵分析图",
          },
        },
      ],
    },
  ],
};

export default function UrbanRenewalDesignPage() {
  return <CaseStudyTemplate content={CONTENT} />;
}
