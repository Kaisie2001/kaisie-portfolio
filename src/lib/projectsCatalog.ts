export type Lang = "en" | "zh";

export interface PortfolioProject {
  id: string;
  number: string;
  year: string;
  domain: Record<Lang, string>;
  title: Record<Lang, string>;
  objective: Record<Lang, string>;
  methods: string;
  coverImage: string;
  coverAlt: Record<Lang, string>;
  coverFit?: "cover" | "contain";
  href: string;
  liveDemoHref?: string;
  liveDemoLabel?: Record<Lang, string>;
  pdfHref?: string;
  pdfLabel?: Record<Lang, string>;
  githubHref?: string;
}

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: "heat-equity",
    number: "01",
    year: "2026",
    domain: {
      en: "HKU MSc Dissertation · Distinction",
      zh: "香港大学硕士毕业论文 · Distinction",
    },
    title: {
      en: "The Double Burden of Commuting: Urban Heat & Transit Equity in Hong Kong",
      zh: "通勤的双重负担：香港高密度城市热暴露与交通可达性公平研究",
    },
    objective: {
      en: "Evaluated summer heat exposure across 1,027 public-housing origins and 276 High-SVI walking routes to MTR entrances—pinpointing 77 high-exposure corridors (only 26 with cooler alternatives) to guide shaded corridor upgrades.",
      zh: "评估香港 1,027 栋公屋起点与 276 条高社会脆弱性（High-SVI）步行接驳地铁路径的夏季热暴露，识别 77 条高暴露走廊（仅 26 条存在更凉爽替代路径），为遮阳廊道与微环境改造提供分级规划依据。",
    },
    methods: "GEE (Landsat 8/9) · ArcGIS Pro · Python (GeoPandas) · sDNA · GWR / OLS",
    coverImage: "/images/projects/heat-surface.png",
    coverAlt: {
      en: "Hong Kong long-term summer thermal exposure surface maps from Landsat 8 and 9",
      zh: "基于 Landsat 8/9 的香港夏季长期地表热暴露空间分布图",
    },
    coverFit: "contain",
    href: "/work/heat-aware-route-experience",
  },
  {
    id: "tracewall-hk",
    number: "02",
    year: "2026",
    domain: {
      en: "ESG & Circular Built Environment · B2B SaaS",
      zh: "ESG 与循环建筑环境 · B2B SaaS 原型",
    },
    title: {
      en: "TraceWall-HK: Material Passport & Carbon Governance for Commercial Fit-Outs",
      zh: "TraceWall-HK：香港商厦室内分隔系统数字材料护照与碳治理平台",
    },
    objective: {
      en: "Designed a Hong Kong-localised lifecycle carbon passport and scenario LCA comparison engine for high-turnover commercial partitions—bridging ISO 14067, BEAM Plus Interiors, and Module C/D circular value recovery.",
      zh: "针对香港商业写字楼高频退租翻新痛点，打造本地化全生命周期材料护照与动态 LCA 碳排对比平台，打通 ISO 14067、BEAM Plus Interiors 与 Module C/D 循环价值核算。",
    },
    methods: "React 19 · TypeScript · Tailwind v4 · Dynamic LCA · HKEX ESG",
    coverImage: "/images/projects/tracewall-cover.png",
    coverAlt: {
      en: "TraceWall-HK modular office partition system with digital QR passport overlay",
      zh: "TraceWall-HK 香港写字楼玻璃分隔系统与数字碳护照界面示意",
    },
    coverFit: "cover",
    href: "/work/tracewall-hk",
    githubHref: "https://github.com/Kaisie2001/2010-project2",
  },
  {
    id: "velobotics-ai-guide",
    number: "03",
    year: "2026",
    domain: {
      en: "Smart Mobility · Beijing Velobotics Internship",
      zh: "智能出行 · 北京智驾观光车产品实习",
    },
    title: {
      en: "BUDI Cockpit HMI, Voice Director & AI Companion Design",
      zh: "智驾观光车 HMI 交互、语音工作台与 AI 角色设计",
    },
    objective: {
      en: "Diagnosed first-use interaction barriers on autonomous sightseeing shuttles and shipped a working 2048×1280 cockpit HMI demo (BUDI-HMI-Demo), an emotion-synced MiniMax TTS audition workbench (lum-voice-director), and 3D/2.5D BUDI companion IP styling.",
      zh: "围绕景区智驾观光车降低首次开口门槛，独立交付离线可实操车机 HMI 演示系统（BUDI-HMI-Demo）、语音×灯语同步工作台（lum-voice-director）及 BUDI 角色造型与多态动效规范。",
    },
    methods: "Cockpit HMI Demo · Voice Director & TTS · AI Character Styling · 2.5D/3D Rig",
    coverImage: "/images/projects/budi-character-design.png",
    coverAlt: {
      en: "BUDI AI companion character design sheet with wheel-inspired crown rings and translucent visor",
      zh: "BUDI 智能伴游角色设计方案图（车轮灵感顶饰、透明面罩与五态表情）",
    },
    coverFit: "contain",
    href: "/work/velobotics-ai-guide",
    githubHref: "https://github.com/Kaisie2001/lum-voice-director",
  },
  {
    id: "robotaxi-rain-mode",
    number: "04",
    year: "2026",
    domain: {
      en: "Autonomous Mobility · Changan Automobile & Live Demo",
      zh: "自动驾驶出行 · 长安汽车实习与在线原型",
    },
    title: {
      en: "Robotaxi Service Blueprint, AI NPS Diagnosis & Rain-Aware PUDO Prototype",
      zh: "Robotaxi 全链路服务规则、AI NPS 归因与雨天上车点推荐原型",
    },
    objective: {
      en: "Translated end-to-end Robotaxi journeys (discovery, verification, PUDO, exception handling) into functional rules, rebuilt a 3-tier AI NPS taxonomy (~90% accuracy on 280+ records), and shipped a rain-aware pickup prototype.",
      zh: "将 Robotaxi 从核验、上车到异常停靠全流程拆解为服务流与边界规则；重构三级 NPS AI 分类流（280+ 条人工校验准确率 ~90%）；并落地雨天避雨上车点推荐交互原型。",
    },
    methods: "Service Blueprint · PRD · AI Taxonomy · Interactive Prototype",
    coverImage: "/images/projects/robotaxi-cover.jpg",
    coverAlt: {
      en: "Isometric rainy evening streetscape with an autonomous Robotaxi arriving at a lit sheltered curbside pickup zone along a covered colonnade path",
      zh: "雨夜自动出租车驶入带顶棚避雨上车区的空间路径规划概念封面",
    },
    coverFit: "cover",
    href: "/lab/robotaxi-opening",
  },
  {
    id: "local-life-agent",
    number: "05",
    year: "2026",
    domain: {
      en: "AI Agent Workflow · Geospatial Routing & Live Demo",
      zh: "AI Agent 工作流 · 空间路径规划与在线 Demo",
    },
    title: {
      en: "Local-Life Multi-Stop Planning Agent",
      zh: "本地生活多站点规划与执行 Agent",
    },
    objective: {
      en: "Upgraded to a voice-first planning AI: speak your intent hands-free, let the agent follow up by voice only if key details like time or location are missing, and generate multi-factor POI routes with fallback logic and booking simulation.",
      zh: "升级为打开即可语音对话的本地生活规划 AI：无需手动填表，用户直接口述需求，仅在缺时间或地点时由 AI 语音反问补齐，随即完成多因子 POI 评分、主备路径规划与执行模拟。",
    },
    methods: "Next.js 15 · OpenStreetMap · GeoRouter · Constraint Parsing · Fallback Logic",
    coverImage: "/images/projects/local-life-cover.jpg",
    coverAlt: {
      en: "Isometric dark obsidian urban model with a golden acoustic voice core radiating a multi-stop primary and backup route across three lit destinations",
      zh: "深色城市建筑体块与金色声学语音核心串联多站点主备路径概念封面",
    },
    coverFit: "cover",
    href: "/work/local-life-planning-agent",
    liveDemoHref: "/work/local-life-planning-agent/demo",
    liveDemoLabel: { en: "Live Demo", zh: "在线体验" },
    githubHref: "https://github.com/Kaisie2001/v3.0meituan",
  },
  {
    id: "fresh-retail-ml",
    number: "06",
    year: "2024",
    domain: {
      en: "ICCREM 2024 First-Author Paper · Challenge Cup Bronze",
      zh: "ICCREM 2024 一作论文 · 挑战杯校级铜奖",
    },
    title: {
      en: "ML-Driven Urban Facility Site Selection: Fresh Retail & EV Charging",
      zh: "基于多源大数据与机器学习的城市设施选址预测（生鲜零售 & 充电桩）",
    },
    objective: {
      en: "Engineered a 200m×200m grid framework (8,625 grids, 134,849 POIs) combining 2SFCA accessibility, a custom Travel Convenience Index, and Random Forest regression (R² = 0.809) to forecast supply-demand gaps in Guangzhou, extended to public EV charging site selection.",
      zh: "以广州中心四区 8,625 个 200m 网格与 13.4 万条 POI 为基础，融合两步移动搜索法（2SFCA）、自建出行便利度指数（TCI）与随机森林模型（R² = 0.809）识别供需缺口，并拓展至新能源公共充电桩选址与分层运营策略。",
    },
    methods: "Python (Scikit-learn) · Random Forest · ArcGIS 2SFCA · Kriging · Multi-Source POI",
    coverImage: "/images/projects/fresh-retail-cover.png",
    coverAlt: {
      en: "Random Forest estimated fresh retail supply gap across 8,625 Guangzhou 200 m urban grids",
      zh: "基于随机森林测算的广州中心四区 8,625 个网格生鲜零售供给缺口分布图",
    },
    coverFit: "contain",
    href: "/work/fresh-retail-ml-site-selection",
    pdfHref: "/docs/iccrem-2024-fresh-retail.pdf",
    pdfLabel: { en: "Paper PDF", zh: "论文 PDF" },
  },
  {
    id: "urban-renewal-design",
    number: "07",
    year: "2023–2024",
    domain: {
      en: "Urban Design & Residential Architecture · SCUT",
      zh: "城市更新与住区建筑设计 · 华南理工",
    },
    title: {
      en: "Industrial Railway Renewal & Intergenerational Community Design",
      zh: "广州西站铁路更新与天河代际未来社区设计（分板块展示）",
    },
    objective: {
      en: "Two dedicated physical design studios structured as independent tracks: Track 01 Guangzhou West Station abandoned railway renewal (7-zone potential model & 24 nodes), and Track 02 Tianhe car-free intergenerational residential community with 21.7–65.3 m² modular units.",
      zh: "两套按空间尺度独立拆分的实体设计作品：板块 01 广州西站废弃铁路“明暗折叠”24 节点更新；板块 02 天河地下双层分流与 21.7–65.3 m² 轻钢模块化代际未来社区。",
    },
    methods: "ArcGIS Evaluation · Rhino · AutoCAD · Photoshop · Modular Light-Steel",
    coverImage: "/images/projects/urban-community.png",
    coverAlt: {
      en: "Sectional perspective cutaway axonometric of Tianhe intergenerational residential community",
      zh: "天河代际未来社区地下双层交通与退台住区剖轴测表现图",
    },
    coverFit: "contain",
    href: "/work/urban-renewal-design",
    pdfHref: "/docs/undergrad-urban-design-portfolio.pdf",
    pdfLabel: { en: "Portfolio PDF", zh: "本科作品集 PDF" },
  },
  {
    id: "hk-gba-spatial-analytics",
    number: "08",
    year: "2025–2026",
    domain: {
      en: "HKU MSc Spatial & Transport Analytics",
      zh: "香港大学空间计量与交通分析精选",
    },
    title: {
      en: "Cross-Border GBA Transit Coupling & HK Rental Spatial Mismatch",
      zh: "深港跨境轨交巴士耦合优化与香港租金空间错配建模",
    },
    objective: {
      en: "Two Hong Kong/GBA quantitative investigations: (1) network betweenness centrality & 300m isochrone coupling across Huanggang, Liantang, and Shenzhen Bay ports; (2) Gradient Boosting (R²=0.818) + MGWR (R²=0.910) isolating 31.29% high-premium/low-income housing mismatch hotspots.",
      zh: "两项立足香港与大湾区的空间定量研究：（1）评估皇岗、莲塘与深圳湾口岸 300m 等时圈及网络介数中心性，识别跨境“交通洼地”；（2）以 Gradient Boosting（R²=0.818）与 MGWR（R²=0.910）定位香港 31.29% 高溢价低收入空间错配热点。",
    },
    methods: "MGWR · Gradient Boosting · Bivariate Moran's I · Betweenness Centrality · NetworkX",
    coverImage: "/images/projects/szhk-commuting.png",
    coverAlt: {
      en: "Shenzhen and Hong Kong cross-border public transport network betweenness centrality map",
      zh: "深港跨境公交与轨道交通网络介数中心性空间分析图",
    },
    coverFit: "contain",
    href: "/work/hk-gba-spatial-analytics",
  },
  {
    id: "senior-canteen-fieldwork",
    number: "09",
    year: "2023–2024",
    domain: {
      en: "Urban Fieldwork & Heritage Conservation · WUPENiCity & GZPI",
      zh: "城市田野调研与历史保育 · WUPENiCity 国奖 & GZPI",
    },
    title: {
      en: "Senior Dining Halls Accessibility Fieldwork & Historic District Survey",
      zh: "广州长者饭堂跨代消费调研与历史文化街区保育（GZPI）",
    },
    objective: {
      en: "Empirical fieldwork separated cleanly from design studios: GIS spatial accessibility across central Guangzhou, 160+ surveys & 26 NVivo interviews for WUPENiCity Third Prize Senior Dining Halls study, plus GZPI historic conservation inventory work.",
      zh: "独立于建筑设计的田野与政策实证专题：以广州 1,274+ 所长者饭堂、160+ 问卷与 26 组 NVivo 访谈获 WUPENiCity 国际三等奖，并结合 GZPI 广州名城所历史建筑普查形成完整调研谱系。",
    },
    methods: "GIS Spatial Network · Field Survey (n=160+) · NVivo Coding · Heritage Conservation",
    coverImage: "/images/projects/senior-canteen-distribution.png",
    coverAlt: {
      en: "GIS spatial network of Guangzhou Senior Dining Halls investigated in field survey",
      zh: "广州中心城区长者饭堂实地调研 GIS 空间网络分布图",
    },
    coverFit: "contain",
    href: "/work/senior-canteen-fieldwork",
    pdfHref: "/docs/undergrad-urban-design-portfolio.pdf",
    pdfLabel: { en: "Fieldwork Report PDF", zh: "调研报告 PDF" },
  },
];
