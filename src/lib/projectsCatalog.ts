export type Lang = "en" | "zh";

export type ProjectCategory = "product" | "research" | "design";

export interface CategoryMeta {
  id: ProjectCategory;
  index: string;
  tabLabel: Record<Lang, string>;
  label: Record<Lang, string>;
}

export const PROJECT_CATEGORIES: readonly CategoryMeta[] = [
  {
    id: "product",
    index: "01",
    tabLabel: {
      en: "Interactive & AI",
      zh: "交互与 AI 原型",
    },
    label: {
      en: "Interactive & AI Prototypes",
      zh: "交互开发与 AI 原型",
    },
  },
  {
    id: "research",
    index: "02",
    tabLabel: {
      en: "Papers & Analytics",
      zh: "论文与空间分析",
    },
    label: {
      en: "Papers & Spatial Analytics",
      zh: "论文与空间定量分析",
    },
  },
  {
    id: "design",
    index: "03",
    tabLabel: {
      en: "Urban & Spatial Design",
      zh: "城市与空间设计",
    },
    label: {
      en: "Urban & Architectural Design",
      zh: "城市更新与空间设计",
    },
  },
];

export interface PortfolioProject {
  id: string;
  category: ProjectCategory;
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
}

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  /* ─── 01 · INTERACTIVE & AI PROTOTYPES (2026) ─── */
  {
    id: "velobotics-ai-guide",
    category: "product",
    number: "01",
    year: "2026",
    domain: {
      en: "Smart Mobility · Beijing Velobotics Internship",
      zh: "智能出行 · 智行者科技产品实习",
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
  },
  {
    id: "local-life-agent",
    category: "product",
    number: "02",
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
      en: "Voice-first planning AI: speak your intent hands-free, let the agent follow up by voice only if key details like time or location are missing, and generate multi-factor POI routes with fallback logic and booking simulation.",
      zh: "打开即可语音对话的本地生活规划 AI：无需手动填表，用户直接口述需求，仅在缺时间或地点时由 AI 语音反问补齐，随即完成多因子 POI 评分、主备路径规划与执行模拟。",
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
  },
  {
    id: "robotaxi-rain-mode",
    category: "product",
    number: "03",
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
    id: "tracewall-hk",
    category: "product",
    number: "04",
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
  },

  /* ─── 02 · PAPERS & SPATIAL ANALYTICS (2026 → 2024) ─── */
  {
    id: "heat-equity",
    category: "research",
    number: "05",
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
    id: "hk-gba-spatial-analytics",
    category: "research",
    number: "06",
    year: "2025–2026",
    domain: {
      en: "HKU MSc Independent Spatial Analytics",
      zh: "香港大学独立空间计量研究",
    },
    title: {
      en: "HK Rental Location Premium vs. Income Spatial Mismatch",
      zh: "香港租金区位溢价与居民收入空间错配建模",
    },
    objective: {
      en: "Independent quantitative spatial study across 1,778 Centaline listings and 1.015M Foursquare POIs on 500 m LOOCV grids: Gradient Boosting (R² = 0.818) isolates pure location overprice, while MGWR (R² = 0.9103) and Bivariate Moran's I pinpoint 31.29% High-Premium / Low-Income hotspots.",
      zh: "独立完成的香港住房可负担性空间建模：整合 1,778 套清洗挂牌房源与 101.5 万条 POI 于 500m LOOCV 网格，先以 Gradient Boosting（R² = 0.818）剥离纯区位溢价，再以 MGWR（R² = 0.9103）与双变量 Moran's I 精准识别全港 31.29% 高溢价—低收入（HL）错配热点。",
    },
    methods: "Gradient Boosting · MGWR · Bivariate Moran's I · LOOCV 500m Grids · KDE",
    coverImage: "/images/projects/hkgba-mismatch.png",
    coverAlt: {
      en: "Hong Kong 500 m Overprice-Income Spatial Mismatch map highlighting 31.29% High-Low affordability stress grids",
      zh: "香港 500m 网格租金区位溢价与收入错配双变量空间分布图（高亮 31.29% HL 错配热点）",
    },
    coverFit: "contain",
    href: "/work/hk-gba-spatial-analytics",
  },
  {
    id: "fresh-retail-ml",
    category: "research",
    number: "07",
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
    id: "senior-canteen-fieldwork",
    category: "research",
    number: "08",
    year: "2024",
    domain: {
      en: "Quantitative & Empirical Fieldwork · WUPENiCity 3rd Prize",
      zh: "规划定量与实证调研 · WUPENiCity 国际三等奖",
    },
    title: {
      en: "Senior Dining Halls Fieldwork: Cross-Generational Supply & Operations",
      zh: "广州长者饭堂跨代消费调研与可持续运营研究",
    },
    objective: {
      en: "WUPENiCity International Third Prize report investigating cross-generational consumerism across 1,274+ Guangzhou senior canteens via GIS spatial mapping, 160+ Likert surveys, and 26 NVivo interviews.",
      zh: "WUPENiCity 国际竞赛三等奖作品：围绕“年轻人打卡长者饭堂”现象开展广州 1,274+ 所站点 GIS 测度、160+ 量化问卷与 26 组 NVivo 文本编码研究。",
    },
    methods: "GIS Spatial Network · Likert Survey (n=160+) · NVivo Coding",
    coverImage: "/images/projects/senior-canteen-distribution.png",
    coverAlt: {
      en: "GIS spatial network of Guangzhou Senior Dining Halls investigated in field survey",
      zh: "广州中心城区长者饭堂实地调研 GIS 空间网络分布图",
    },
    coverFit: "contain",
    href: "/work/senior-canteen-fieldwork",
    pdfHref: "/docs/undergrad-urban-design-portfolio.pdf",
    pdfLabel: { en: "Report PDF", zh: "调研报告 PDF" },
  },

  /* ─── 03 · URBAN & ARCHITECTURAL DESIGN (2025 Thesis First → 2024 → 2023) ─── */
  {
    id: "baiyun-water-urban-renewal",
    category: "design",
    number: "09",
    year: "2025",
    domain: {
      en: "2025 BEng Graduation Thesis · SCUT",
      zh: "2025 本科毕业设计 · 华南理工",
    },
    title: {
      en: "Water-Resilient Urban Renewal: Guangzhou Baiyun Hub (5.01 km²)",
      zh: "碧涌云枢·织绿新城：广州白云站片区融合水科学的城市更新规划设计",
    },
    objective: {
      en: "2025 graduation design coupling SWMM hydrological modelling (P=50 & P=100-year storms) with 5.01 km² Baiyun Station TOD masterplanning—integrating subcatchment LID allocation, a dual-axis commercial/ecological structure, and underground stormwater retention parks.",
      zh: "2025 本科毕业设计：在用地布局与节点设计中嵌入 SWMM 水文模拟（P=50/100 年暴雨校验），统筹广州白云站周边 5.01 km² 片区双轴结构、40 个地块总平、全区鸟瞰及「中轴商业+地下雨水调蓄池」剖面营造。",
    },
    methods: "SWMM Hydrological Modelling · LID Simulation · Rhino · ArcGIS · Urban Masterplan",
    coverImage: "/images/projects/grad-birdseye.jpg",
    coverAlt: {
      en: "Bird's-eye panoramic urban design rendering of 5.01 sq km Baiyun Hub water-resilient urban renewal",
      zh: "广州白云站片区 5.01 km² 融合水科学城市更新设计全区鸟瞰图",
    },
    coverFit: "contain",
    href: "/work/baiyun-water-urban-renewal",
  },
  {
    id: "urban-renewal-design",
    category: "design",
    number: "10",
    year: "2024",
    domain: {
      en: "Urban Renewal Studio · SCUT",
      zh: "城市更新设计课 · 华南理工",
    },
    title: {
      en: "Guangzhou West Station Abandoned Railway \"Dark/Light Folds\" Renewal",
      zh: "广州西站废弃铁路“明暗折叠”城市更新设计",
    },
    objective: {
      en: "Scored 7 abandoned corridor segments across cultural, slow-mobility, and public criteria before converting spatial 'Dark Folds' into a 24-node masterplan with wavy canopy wholesale markets, detachable rail cars, and over-track skybridges.",
      zh: "构建 I–VII 铁道区段文旅、慢行与公共性评价模型，提出“明暗折叠”转译框架，串联波浪市场改造、7 类可移动车厢与跨铁天桥构建 24 节点连续公共绿廊。",
    },
    methods: "AHP Potential Evaluation · ArcGIS · Rhino · AutoCAD · Photoshop",
    coverImage: "/images/projects/urban-renewal-cover.png",
    coverAlt: {
      en: "Bird's-eye axonometric rendering of Guangzhou West Station abandoned railway urban renewal",
      zh: "广州西站废弃铁路沿线城市更新全景鸟瞰轴测图",
    },
    coverFit: "contain",
    href: "/work/urban-renewal-design",
    pdfHref: "/docs/undergrad-urban-design-portfolio.pdf",
    pdfLabel: { en: "Portfolio PDF", zh: "作品集 PDF" },
  },
  {
    id: "tianhe-intergenerational-community",
    category: "design",
    number: "11",
    year: "2023–2024",
    domain: {
      en: "Residential Architecture Studio · SCUT",
      zh: "住区建筑设计 · 华南理工",
    },
    title: {
      en: "Tianhe Intergenerational Future Community Architecture (2035)",
      zh: "天河高校圈 2035 代际互助未来社区住区与单体设计",
    },
    objective: {
      en: "Addressed youth housing stress and elderly isolation in Tianhe's university cluster via -1F/-2F car-free radial zoning, subterranean TOD concourses, and 21.7–65.3 m² galvanized light-steel modular living units.",
      zh: "针对高校周边青年租住高压与长者孤独痛点，采用 -1F/-2F 双层地下分流实现全龄无车公园地面，并设计接入环形物流轨道的 21.7–65.3 m² 镀锌轻钢装配式共居户型。",
    },
    methods: "Demographic Survey · -1F/-2F Radial Zoning · Rhino Cutaway · Modular Light-Steel",
    coverImage: "/images/projects/urban-community.png",
    coverAlt: {
      en: "Sectional perspective cutaway axonometric of Tianhe intergenerational residential community",
      zh: "天河代际未来社区地下双层交通与立体退台剖轴测表现图",
    },
    coverFit: "contain",
    href: "/work/tianhe-intergenerational-community",
    pdfHref: "/docs/undergrad-urban-design-portfolio.pdf",
    pdfLabel: { en: "Portfolio PDF", zh: "作品集 PDF" },
  },
];
