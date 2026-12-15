import type { Metadata } from "next";
import { StoryMapTemplate, type StoryMapContent } from "@/components/work/StoryMapTemplate";

export const metadata: Metadata = {
  title: "Northern Metropolis Jobs–Housing Analytics & HK Rental Spatial Mismatch — StoryMap Presentation",
  description:
    "Northern Metropolis 250 m jobs-housing GWR & SZ-HK transit coupling (URBA6008) and independent Hong Kong rental premium vs. income spatial mismatch MGWR study (MDUM1010).",
};

const CONTENT: StoryMapContent = {
  number: "06",
  year: "2025–2026",
  domain: {
    en: "HKU MSc Spatial & Transport Analytics · StoryMap",
    zh: "香港大学空间计量与交通分析 · StoryMap 汇报",
  },
  title: {
    en: "Northern Metropolis Jobs–Housing Analytics & HK Rental Spatial Mismatch",
    zh: "北部都会区职住空间平衡建模与香港租金溢价错配研究",
  },
  subtitle: {
    en: "Two Hong Kong & GBA empirical studies: URBA6008 Northern Metropolis 250 m jobs–housing GWR & Hung Shui Kiu 2033 forecasting, paired with an independent ML + MGWR housing affordability mismatch model.",
    zh: "呈现两项立足香港与深港都市圈的空间计量研究：URBA6008 北部都会区 250 m 网格 GWR 职住建模与洪水桥 2033 产业预测，及独立完成的机器学习+MGWR 香港租金空间错配建模。",
  },
  role: {
    en: "Independent Spatial Modeller (Study B) · Research & Data Lead (Study A)",
    zh: "独立空间建模分析（研究 B）· 研究架构与空间数据统筹（研究 A）",
  },
  methods: "GWR · MGWR · Gradient Boosting · Bivariate Moran's I · 250 m / 500 m Grids · ATS / ICT · Network Betweenness",
  outcome: {
    en: "MGWR R² = 0.9103 · 31.29% HL Mismatch · HSK / Ha Tsuen +15–20% 2033 Job Forecast",
    zh: "MGWR 解释度 R² = 0.9103 · 31.29% HL 错配热点 · 洪水桥/厦村 2033 就业 +15–20% 预测",
  },
  coverMedia: {
    src: "/images/projects/szhk-commuting.png",
    alt: {
      en: "Shenzhen and Hong Kong public transport network betweenness centrality map",
      zh: "深港跨境公交与地铁网络介数中心性空间分析图",
    },
    lightMat: true,
    fit: "contain",
  },
  executiveSummary: {
    heading: {
      en: "Diagnosing Structural Friction Across Northern Metropolis Growth & HK Housing Affordability",
      zh: "从北部都会区职住配置到香港微观租金—收入空间错配的双维实证",
    },
    paragraphs: [
      {
        en: "High-density metropolitan growth concentrates jobs along central rail spines while leaving Northern Metropolis new towns and lower-income neighbourhoods absorbing uneven commuting impedance and rent-to-income stress.",
        zh: "在高密度城市格局下，就业高度向维港核心区集聚，而北部都会区新市镇与中低收入旧区往往承载着更突出的通勤阻抗与隐性租金溢价压力。",
      },
      {
        en: "Study A (URBA6008) bridges initial Shenzhen–Hong Kong Metro–Bus port coupling with territory-wide 250 m × 250 m GWR modeling and 2033 Hung Shui Kiu / Ha Tsuen employment projections. Study B (MDUM1010, solo-executed) deploys Gradient Boosting, multiscale GWR, and Bivariate Moran's I across 500 m LOOCV grids to isolate true location-driven rent stress.",
        zh: "研究 A（URBA6008）由深港“地铁+巴士”口岸网络耦合深化为全港 250m 网格 GWR 职住建模与洪水桥/厦村 2033 就业情景预测；研究 B（MDUM1010 独立完成）则以梯度提升回归、MGWR 与双变量 Moran's I 在 500m 网格上精准拆解区位溢价与居民支付能力错配。",
      },
    ],
    stats: [
      {
        value: "0.9103",
        label: { en: "MGWR R² (Study B · Solo)", zh: "MGWR R²（研究 B 独立建模）" },
      },
      {
        value: "31.29%",
        label: { en: "High-Premium / Low-Income Grids", zh: "高溢价—低收入（HL）错配网格" },
      },
      {
        value: "+15–20%",
        label: { en: "HSK/Ha Tsuen 2033 Job Growth", zh: "洪水桥/厦村 2033 预测就业增长" },
      },
    ],
    sideMedia: {
      src: "/images/projects/hkgba-corridor-framework.png",
      alt: {
        en: "Northern Metropolis and Harbour Metropolis conceptual spatial corridor framework",
        zh: "香港《2030+》北部都会区、维港都会区与东西部发展走廊空间框架图",
      },
      caption: {
        en: "Hong Kong 2030+ & Northern Metropolis corridor context framing cross-border mobility and jobs–housing allocation.",
        zh: "衔接香港《2030+》与北部都会区战略的东西部走廊、创科走廊及深港口岸联动空间基底。",
      },
      lightMat: true,
    },
  },
  chapters: [
    {
      id: "ch1-northern-metropolis-jobs",
      number: "01",
      title: {
        en: "Study A: Northern Metropolis Jobs–Housing Balance & SZ–HK Coupling (URBA6008)",
        zh: "研究 A：香港北部都会区职住平衡建模与深港跨境网络耦合（URBA6008）",
      },
      subtitle: {
        en: "Research pivot from SZ–HK Metro–Bus corridors to 250 m × 250 m ATS/ICT engineering, 4-sector GWR heterogeneity, and Hung Shui Kiu 2033 job forecasting.",
        zh: "从深港口岸“地铁+巴士”介数研究切入，主导转向《2030+》北部都会区 250m 网格 ATS/ICT 指标构建、四类产业 GWR 建模及洪水桥/厦村 2033 预测。",
      },
      sidecarSlides: [
        {
          id: "slide-gba-pivot",
          badge: { en: "Research Pivot & Scope", zh: "研究转向与政策框架" },
          heading: {
            en: "From Cross-Border Port Bottlenecks to Northern Metropolis Jobs–Housing Structural Reform",
            zh: "超越过境通道效率：直指北部都会区“轨道悖论”与职住失衡根源",
          },
          narrative: [
            {
              en: "The study began by benchmarking complementary 'Shenzhen Metro + Hong Kong Bus' clearance and transfer friction across Huanggang (24h, ~30 min separate clearance), Liantang (15–20 min mixed freight-passenger), and Shenzhen Bay (10–15 min co-located inspection).",
              zh: "项目初期对比皇岗（24 小时、约 30 分钟两地两检）、莲塘（15–20 分钟客货混行）与深圳湾（10–15 分钟一地两检）三大口岸，识别非直达轨交覆盖带的换乘断点。",
            },
            {
              en: "Following focused literature review and supervisor alignment I led mid-term, the team pivoted to diagnose Hong Kong's deeper 'Transit Paradox': MTR improves corridor speed yet jobs remain over-centralised along Victoria Harbour, forcing new towns in the Northern Metropolis into prolonged commutes and job-housing ratios outside the 0.8–1.2 standard.",
              zh: "中期结合文献研判与导师沟通后，团队将研究纵深推进至全港职住关系——剖析“轨道改善却未自动消解跨区长通勤”的交通悖论，围绕《2030+》与《北部都会区行动纲领》展开定量论证。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "My Individual Scope", zh: "个人核心分工" },
              outcome: { en: "Framework · 250m DB · 1/4 StoryMap", zh: "研究框架 · 250m 数据库 · 1/4 StoryMap" },
              tone: "sky",
            },
            {
              prompt: { en: "Three Initial Gateways", zh: "前期对比口岸" },
              outcome: { en: "Huanggang · Liantang · SZ Bay", zh: "皇岗 · 莲塘 · 深圳湾" },
              tone: "neutral",
            },
          ],
          caption: {
            en: "Hong Kong 2030+ dual-metropolis framework anchoring Western Economic Corridor, Knowledge & Technology Corridor, and Northern Metropolis.",
            zh: "香港《2030+》双都会区概念框架：串联西部经济走廊、东部创科走廊与北部都会区。",
          },
          media: {
            src: "/images/projects/hkgba-corridor-framework.png",
            alt: {
              en: "Northern Metropolis and cross-border corridor spatial framework",
              zh: "北部都会区与跨境双走廊空间概念图",
            },
            lightMat: true,
          },
        },
        {
          id: "slide-gba-betweenness",
          badge: { en: "SZ–HK Network Centrality", zh: "深港网络介数中心性" },
          heading: {
            en: "1 km Bus Betweenness Identifies Western & Eastern Secondary Commuting Spines",
            zh: "1 km 巴士路网介数分析定位深圳湾（西翼）与莲塘（东翼）次级通勤脊线",
          },
          narrative: [
            {
              en: "Constructed an integrated Shenzhen–Hong Kong public transit topology combining 300 m port isochrones, 1 km bus-route betweenness, and 10 km metro betweenness layers.",
              zh: "在叠加 300 m 口岸公交等时圈的基础上，分别测算 1 km 巴士路网与 10 km 地铁网络介数中心性，量化各路段在跨境联运中的中转桥梁作用。",
            },
            {
              en: "Beyond Futian / Lok Ma Chau rail arteries, high betweenness clusters at Shenzhen Bay–Tin Shui Wai (western living corridor) and Liantang–Northern NT (eastern industrial corridor), exposing boundary 'traffic depressions' where POI demand outpaces service supply.",
              zh: "除福田/落马洲铁路主轴外，介数分析明确识别出“深圳湾—天水围”西部生活走廊与“莲塘—新界东北”东部产业走廊，定位接驳频次与 POI 需求不匹配的“交通洼地”。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "Western Secondary Axis", zh: "西部次级通道" },
              outcome: { en: "SZ Bay ↔ Tin Shui Wai", zh: "深圳湾 ↔ 天水围走廊" },
              tone: "accent",
            },
            {
              prompt: { en: "Eastern Secondary Axis", zh: "东部次级通道" },
              outcome: { en: "Liantang ↔ Northern NT", zh: "莲塘 ↔ 新界北走廊" },
              tone: "sky",
            },
          ],
          caption: {
            en: "Network Betweenness Analysis (1 km distance of bus routes) across Shenzhen and Hong Kong.",
            zh: "深港边界全域公交路网介数中心性（1 km 距离阈值）空间分布。",
          },
          media: {
            src: "/images/projects/szhk-commuting.png",
            alt: {
              en: "Shenzhen-Hong Kong bus network betweenness centrality",
              zh: "深港公交网络介数中心性空间图",
            },
            lightMat: true,
          },
        },
        {
          id: "slide-urba6008-database",
          badge: { en: "9-Variable 250m Schema", zh: "个人统筹：9 维数据工程" },
          heading: {
            en: "Compiling the Territory-Wide 250 m Spatial Database, ATS & Hierarchical ICT",
            zh: "主导搭建全港 250 m 网格九大指标库，构建分级路速阻抗（ICT）与站点可达性（ATS）",
          },
          narrative: [
            {
              en: "Compiled and standardised nine core indicators across 250 m × 250 m grids from 2021 HK Census, 2024 Foursquare POIs, HK Planning Department road networks, and USGS/NASA Landsat NDVI.",
              zh: "整合 2021 年香港人口普查、2024 年 Foursquare POI、规划署道路矢量与 USGS/NASA Landsat 植被遥感数据，在 250m × 250m 网格尺完成清洗、重分类与变量台账编写。",
            },
            {
              en: "Engineered corporate travel resistance (ICT) using hierarchical road-speed assignments (Highway: 100 km/h · Arterial: 80 km/h · Local: 30 km/h) and one-way traffic rules to compute shortest-time Accessibility of Transportation Stations (ATS).",
              zh: "重点负责出行阻抗（ICT）与站点可达性（ATS）算法落地：按高速公路 100 km/h、主干道 80 km/h、支路 30 km/h 分级赋值，并以所有企业选址为起点严格遵循单行线交通规则测算实际可达耗时。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "Hierarchical Road Speeds", zh: "分级路网时速模型" },
              outcome: { en: "100 / 80 / 30 km/h (One-Way)", zh: "100 / 80 / 30 km/h（含单行规则）" },
              tone: "sky",
            },
            {
              prompt: { en: "Jobs–Housing Standard", zh: "职住平衡基准区间" },
              outcome: { en: "0.8 – 1.2 Job-to-Resident Ratio", zh: "0.8 – 1.2 职住比标准" },
              tone: "neutral",
            },
          ],
          caption: {
            en: "Nine-variable analytical database specification compiled in the URBA6008 Individual Analytical Portfolio.",
            zh: "URBA6008 个人分析报告整理的九大变量定义、数据时效与权威来源台账。",
          },
          media: {
            src: "/images/projects/hkgba-variable-table.png",
            alt: {
              en: "URBA6008 9-variable database table including ATS and ICT hierarchical speeds",
              zh: "URBA6008 九大空间变量与 ATS/ICT 指标定义表",
            },
            lightMat: true,
          },
        },
        {
          id: "slide-urba6008-gwr-forecast",
          badge: { en: "4-Sector GWR & 2033 Forecast", zh: "四业态 GWR 与洪水桥预测" },
          heading: {
            en: "GWR Sector Divergence & Hung Shui Kiu / Ha Tsuen 2033 Employment Projection",
            zh: "揭示四类产业空间分异机制，并推演洪水桥/厦村新发展区 2033 就业承载规模",
          },
          narrative: [
            {
              en: "GWR outperforms global OLS across all four Northern Metropolis strategic sectors (largest AIC gain: Culture & Wellness 6,283.59; Tech & R&D 5,363.58; Trade & Logistics 4,917.63). Technology & R&D depends most strongly on public transport (43.4% grids significant, median R² = 0.381, peak 0.417), whereas Trade & Logistics tracks population concentration (34.0% significant, mean 72.5 jobs/grid up to 3,909).",
              zh: "GWR 证实 Built Environment 驱动力存在显著空间分异：科技研发对公共交通依赖度最高（43.4% 网格显著，局部 R² 峰值 0.417）；商贸物流紧随人口集聚（34.0% 网格显著，单格最高 3,909 个岗位）；文旅康养 AIC 改善最大（6,283.59）。",
            },
            {
              en: "Applied the calibrated GWR model to Hung Shui Kiu / Ha Tsuen (the 'High-end Professional Services & Logistics Hub') through 2033—projecting +15–20% job growth anchored by 794 Professional Services, 346 Tech & R&D, 103,136 Trade & Logistics, and 6,197 Culture & Wellness establishments.",
              zh: "将 GWR 预测模型落地至北部都会区“高端专业服务和物流枢纽”核心区——洪水桥/厦村新发展区：预测至 2033 年就业规模增长 15–20%，测算承载 794 家专业服务、346 家科技研发、103,136 家商贸物流及 6,197 家文旅康养机构分布。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "Tech & R&D Transit Sensitivity", zh: "科创研发对公交敏感度" },
              outcome: { en: "43.4% Sig. (Local R² ≤ 0.417)", zh: "43.4% 显著（局部 R² ≤ 0.417）" },
              tone: "accent",
            },
            {
              prompt: { en: "Hung Shui Kiu 2033 Projection", zh: "洪水桥/厦村 2033 推演" },
              outcome: { en: "+15–20% Growth · 794 Prof. Firms", zh: "就业 +15–20% · 794 专业服务机构" },
              tone: "sky",
            },
          ],
          caption: {
            en: "Territory-wide 250 m × 250 m gridded distribution of Jobs (Type1), Population (t_pop_sum), Road Density (Net_ds), NDVI, and Public Transit (NUM_pub_tr).",
            zh: "全港 250m × 250m 网格核心自变量与就业分布图（就业、人口、路网密度、NDVI 与公共交通可达点）。",
          },
          media: {
            src: "/images/projects/hkgba-250m-variables.png",
            alt: {
              en: "Spatial distribution of 5 variables across 250m grids in Hong Kong",
              zh: "香港 250m 网格五大核心解释变量空间分布总图",
            },
            lightMat: true,
          },
        },
      ],
      wideFigure: {
        badge: { en: "URBA6008 Methodology Pipeline", zh: "URBA6008 研究技术路线图" },
        title: {
          en: "Four-Stage Pipeline: Multi-Source Grids → ATS / ICT Indices → Correlation & GWR → HSK 2033 Strategy",
          zh: "四阶段完整研究链路：多源 250m 网格 → ATS/ICT 阻抗建模 → 相关性与 GWR 模型 → 洪水桥/厦村规划干预",
        },
        src: "/images/projects/hkgba-jobs-housing-method.png",
        alt: {
          en: "URBA6008 Jobs-Housing balance analytical framework",
          zh: "URBA6008 职住平衡空间回归分析框架图",
        },
        caption: {
          en: "Analytical workflow authored for URBA6008 linking 250 m gridded spatial indicators and graded-speed ATS/ICT indices directly into Northern Metropolis policy interventions.",
          zh: "本人梳理绘制的 URBA6008 核心研究架构：贯通多源空间数据清洗、分级路速阻力指数与分行业 GWR 政策仿真。",
        },
        lightMat: true,
      },
    },
    {
      id: "ch2-rental-mismatch",
      number: "02",
      title: {
        en: "Study B: HK Rental Location Premium vs. Income Spatial Mismatch (Independent Research)",
        zh: "研究 B：香港租金区位溢价与居民收入空间错配建模（独立定量研究）",
      },
      subtitle: {
        en: "Solo end-to-end pipeline: isolating external location premiums via Gradient Boosting benchmark rents, then modeling multiscale drivers with MGWR and Bivariate Moran's I.",
        zh: "独立完成全流程定量建模：用 Gradient Boosting 剥离房屋物理基准价值，再结合 MGWR 多尺度回归与双变量 Moran's I 精准识别 31.29% 住房负担错配热点。",
      },
      sidecarSlides: [
        {
          id: "slide-gb-rent",
          badge: { en: "5-Model ML Benchmark", zh: "机器学习剥离基准租金" },
          heading: {
            en: "Gradient Boosting Isolates Pure External Location 'Overprice' (R² = 0.818)",
            zh: "在 5 类算法比选中以 Gradient Boosting（R² = 0.818）分离纯外部区位溢价",
          },
          narrative: [
            {
              en: "Cleaned 9,696 raw Centaline Property Hong Kong listings down to 1,778 complete records (split 1,422 train / 356 test, range $21–113/sqft, mean $40.94/sqft) and benchmarked 5 models (Gradient Boosting, Random Forest, Linear, Ridge, Lasso) on LOOCV-optimised 500 m × 500 m grids.",
              zh: "对中原地产 9,696 条初始挂牌记录严格清洗为 1,778 条全属性样本（1,422 训练 / 356 测试；租金 $21–113/sqft，均值 $40.94），在经 LOOCV 优化的 500m 渔网单元横评 5 类机器学习基准模型。",
            },
            {
              en: "Gradient Boosting emerged top performer (R² = 0.818, mean error $0.25/sqft, SD $4.74/sqft) using intrinsic dwelling features only. Subtracting physical benchmark rent from market rent exposes pure location Overprice.",
              zh: "仅依赖面积、楼层、楼龄、朝向与经纬度坐标，Gradient Boosting 达到 R² = 0.818（平均误差仅 $0.25/sqft），与实际租金做差即抽离出纯粹由地铁、学区、商圈等外部环境赋权的“区位溢价”。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "Top Benchmark (5 Models)", zh: "基准模型横评（5 选 1）" },
              outcome: { en: "Gradient Boosting R² = 0.818", zh: "Gradient Boosting R² = 0.818" },
              tone: "sky",
            },
            {
              prompt: { en: "Dataset & POIs Integrated", zh: "整合实证样本规模" },
              outcome: { en: "1,778 Flats · 1.015M POIs", zh: "1,778 套清洗房源 · 101.5 万条 POI" },
              tone: "neutral",
            },
          ],
          caption: {
            en: "Predicted baseline residential rental spatial surface ($/sqft) across 500 m × 500 m Hong Kong grids.",
            zh: "Gradient Boosting 预测的香港 500m 网格物理基准租金空间分布（$/sqft）。",
          },
          media: {
            src: "/images/projects/rental-mismatch.png",
            alt: {
              en: "Predicted rental prices spatial distribution in Hong Kong",
              zh: "香港分网格预测租金空间分布图",
            },
            lightMat: true,
          },
        },
        {
          id: "slide-income-grid",
          badge: { en: "Spatial Capital Covariates", zh: "居民收入与 12 项区位因子" },
          heading: {
            en: "Contrasting Household Income Against 12 POI-Derived Spatial Capital Metrics",
            zh: "融合人口普查收入面与 12 项“空间资本”可达性特征，检验区位溢价支付落差",
          },
          narrative: [
            {
              en: "Aggregated 1,015,000 cleaned 2024 Foursquare POIs into 12 standardized Euclidean distance variables—including KDE-delimited retail CBD (top 20%) and corporate CCBD (top 10%) polygons—against 2021 TPU median household income (HK$16.8k–155k).",
              zh: "基于 101.5 万条 Foursquare POI 核密度界定商业 CBD（前 20%）与办公核心 CCBD（前 10%），构建涵盖轨交、巴士、分级医疗、学校及公园等 12 项外部空间资本变量，与 2021 年 TPU 家庭月收入（HK$16.8k–155k）网格对齐。",
            },
            {
              en: "Visual overlay reveals that while top-income enclaves track Mid-Levels and Kowloon Tong, steep location premiums aggressively spill over into lower-income inner Kowloon and northwestern New Territories rail corridors.",
              zh: "对比发现高收入集聚带稳居半山与九龙塘，但大量高区位溢价已沿着新界新市镇轨道轴线与九龙旧区向低收入社区显著外溢。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "Income Grid Range", zh: "网格平均收入跨度" },
              outcome: { en: "HK$16.8k – 155k", zh: "HK$16,800 – 155,010" },
              tone: "neutral",
            },
            {
              prompt: { en: "CBD / CCBD Delimitation", zh: "双核心商业区界定" },
              outcome: { en: "Top 20% Retail · 10% Office KDE", zh: "前 20% 商业 / 前 10% 办公核密度" },
              tone: "sky",
            },
          ],
          caption: {
            en: "Average household income spatial distribution at 500 m grid resolution.",
            zh: "500m 网格尺度的香港居民平均收入空间格局图。",
          },
          media: {
            src: "/images/projects/hkgba-income.png",
            alt: {
              en: "Average household income across Hong Kong 500 m grids",
              zh: "香港 500m 网格居民平均收入分布图",
            },
            lightMat: true,
          },
        },
        {
          id: "slide-mgwr-resid",
          badge: { en: "MGWR Multiscale Proof", zh: "MGWR 多尺度回归诊断" },
          heading: {
            en: "MGWR Jumps from OLS R² = 0.1233 to R² = 0.9103 & Uncovers Bimodal Bandwidths",
            zh: "MGWR 解释度较全局 OLS（0.1233）跃升至 R² = 0.9103，并揭示全局/局部双峰带宽",
          },
          narrative: [
            {
              en: "Multiscale GWR sharply outperforms OLS (R² = 0.1233, AICc = 2824.91, Koenker–BP p < 0.01) and fixed-bandwidth GWR (R² = 0.8882, AICc = 1938.88), reaching R² = 0.9103 (Adj. R² = 0.8872, AICc = 698.78).",
              zh: "相比空间盲视的全局 OLS（R² = 0.1233, AICc = 2824.91）与单带宽 GWR（R² = 0.8882, AICc = 1938.88），MGWR 拟合优度跃升至 R² = 0.9103（调整后 0.8872），AICc 骤降至 698.78。",
            },
            {
              en: "Optimal bandwidths polarize cleanly: household income & school networks act globally (bandwidth = 739, 100% significant), whereas CBD access (bandwidth = 30, 73.75% sig., mean -0.305), specialty hospitals (localized NIMBY +0.300, 80.24% sig.), and intangible Victoria Harbour prestige intercepts (67.12% sig.) operate hyper-locally.",
              zh: "多尺度带宽清晰呈现两极分化：家庭收入与校网变量在全港全局尺度（739 邻域，100% 显著）稳定驱动租金底盘；而 CBD 邻近度（30 邻域，73.75% 显著）、专科医院邻避效应（80.24% 显著，正系数 +0.300）及维港文化景观截距（67.12% 显著）呈强局部空间分异。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "OLS → GWR → MGWR Fit", zh: "三模型解释力对比" },
              outcome: { en: "0.123 → 0.888 → 0.9103", zh: "0.123 → 0.888 → 0.9103" },
              tone: "accent",
            },
            {
              prompt: { en: "Bimodal MGWR Scales", zh: "双极作用尺度" },
              outcome: { en: "30 Local vs. 739 Global", zh: "30 邻域（局部）vs. 739（全局）" },
              tone: "sky",
            },
          ],
          caption: {
            en: "MGWR standardized residual surface across Hong Kong 500 m grids confirming random residual structure.",
            zh: "MGWR 标准化残差空间分布：残差随机均匀，确认模型充分吸收空间自相关。",
          },
          media: {
            src: "/images/projects/hkgba-mgwr-resid.png",
            alt: {
              en: "MGWR standardized residual map",
              zh: "MGWR 标准化残差空间分布图",
            },
            lightMat: true,
          },
        },
      ],
      swipe: {
        id: "swipe-overprice-mismatch",
        badge: { en: "Interactive Map Swipe", zh: "交互卷帘对比地图" },
        heading: {
          en: "Comparing Location Overprice vs. Bivariate Income Mismatch (31.29% HL Hotspots)",
          zh: "对比「纯区位溢价 Overprice」与「溢价-收入双变量错配（HL 占 31.29%）」",
        },
        description: {
          en: "Global Bivariate Moran's I is weak (I ≈ 0.0283, pseudo-p < 0.05), proving citywide mismatch masks severe local stress: 31.29% of grids fall into HL (High-Overprice / Low-Income) around Tuen Mun–Yuen Long Tuen Ma Line TOD hubs and regenerating Kwun Tong / Sham Shui Po clusters, alongside 36.80% LL, 16.64% LH, and 15.27% HH.",
          zh: "全局双变量 Moran's I 仅 ≈ 0.0283（pseudo-p < 0.05），证明城市级均值掩盖了局部高压极化：全港 31.29% 网格落入高溢价—低收入（HL）极度负担区（集中于屯门—元朗屯马线 TOD 节点及观塘、深水埗旧城更新带），其余为 36.80% LL、16.64% LH 与 15.27% HH。",
        },
        interactiveHint: {
          en: "Drag the center handle left or right to swipe between pure Location Overprice and Bivariate Income Mismatch.",
          zh: "左右拖动中间滑块，实时对照纯区位溢价表面与双变量负担错配分区。",
        },
        leftLabel: { en: "Location Overprice ($/sqft)", zh: "区位溢价 Overprice" },
        rightLabel: { en: "Overprice–Income Mismatch", zh: "溢价-收入错配 (HL=31.29%)" },
        leftSrc: "/images/projects/hkgba-overprice.png",
        leftAlt: {
          en: "Hong Kong rental location overprice grid map",
          zh: "香港租金区位溢价空间分布图",
        },
        rightSrc: "/images/projects/hkgba-mismatch.png",
        rightAlt: {
          en: "Hong Kong overprice-income bivariate mismatch map",
          zh: "香港租金溢价与收入错配双变量空间分布图",
        },
        lightMat: true,
      },
      wideFigure: {
        badge: { en: "Diagnostic Scatter", zh: "模型残差散点检验" },
        title: {
          en: "Standardized Residual vs. Predicted Rent Diagnostics",
          zh: "标准化残差与预测租金散点诊断图",
        },
        src: "/images/projects/hkgba-residual-plot.png",
        alt: {
          en: "Standardized residual vs predicted plot",
          zh: "标准化残差 vs 预测值散点图",
        },
        caption: {
          en: "Residuals center symmetrically around zero (mean error $0.25/sqft, SD $4.74/sqft), confirming reliable benchmark decomposition.",
          zh: "残差围绕零均值对称收敛（平均误差 $0.25/sqft，标准差 $4.74/sqft），验证物理基准拆分稳健可靠。",
        },
        lightMat: true,
      },
    },
  ],
  conclusion: {
    number: "03",
    heading: {
      en: "Conclusions & Urban Policy Implications for Hong Kong & GBA",
      zh: "研究结论与香港 / 北部都会区规划政策启示",
    },
    takeaways: [
      {
        title: {
          en: "Differentiated Transit & Land-Use Strategy Across Saturated Cores vs. Northern Metropolis",
          zh: "核心区与北部都会区差异化交通与绿地政策：从全局均质转向分区精准管控",
        },
        body: {
          en: "URBA6008 GWR results justify prioritizing public-transit management and FAR green-space concessions (green roofs, vertical greening, permeable paving) in dense Harbour cores while strategically expanding road & rail capacity across Northern Metropolis new towns.",
          zh: "URBA6008 研究证明饱和核心区应主攻公共交通提效与容积率激励（立体绿化、绿屋顶与透水铺装），而北部都会区等新市镇需优先配合产业导入推进道路与跨境轨交基建扩张。",
        },
      },
      {
        title: {
          en: "Align Hung Shui Kiu / Ha Tsuen Land Phasing with Sectoral Drivers",
          zh: "按产业空间敏感度指导洪水桥/厦村 2033 年分段土地与基建投放",
        },
        body: {
          en: "Because Tech & R&D depends heavily on transit accessibility (43.4% significant grids) while Trade & Logistics tracks population concentration (34.0% significant), phasing Hung Shui Kiu's projected +15–20% job growth requires synchronized rail interchanges and cross-departmental land-supply coordination.",
          zh: "面向洪水桥/厦村预计 +15–20% 的就业增长，需针对科技研发（强依赖公交站点密度）优先布局高频接驳站点周边用地，同时围绕人口导入期统筹商贸物流与社区配套时序。",
        },
      },
      {
        title: {
          en: "Target Public Housing & TOD Subsidies Directly at HL + High-Intercept Stress Zones",
          zh: "精准锚定「HL 错配 + 高 MGWR 截距」叠加区部署公营房屋与租务补贴",
        },
        body: {
          en: "Rather than uniform territory-wide subsidies, MDUM1010 pinpoints the 31.29% High-Overprice / Low-Income grids along Tuen Mun–Yuen Long rail hubs and regenerating inner Kowloon corridors as highest-ROI targets for rent assistance and TOD anti-speculation monitoring.",
          zh: "MDUM1010 空间诊断表明全港均摊补贴效率偏低；应将公营房屋供应与租金补贴优先聚焦于屯门—元朗沿线及观塘、深水埗旧城更新带等“高溢价—低收入（HL）”极化热点，并预警新兴轨交枢纽投机性涨租风险。",
        },
      },
    ],
  },
  references: [
    "HKU URBA6008 Study (2025): Planning Implications of the Jobs-Housing Relationship: A Case of Hong Kong's Northern Metropolis (with Shenzhen–Hong Kong Metro–Bus corridor scoping).",
    "HKU MDUM1010 Independent Quantitative Study (2025): Spatial Mismatch Between Rental Premiums and Resident Income in Hong Kong (Gradient Boosting + MGWR + Bivariate Moran's I).",
  ],
};

export default function HkGbaSpatialAnalyticsPage() {
  return <StoryMapTemplate content={CONTENT} />;
}
