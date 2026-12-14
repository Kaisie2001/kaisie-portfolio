import type { Metadata } from "next";
import { StoryMapTemplate, type StoryMapContent } from "@/components/work/StoryMapTemplate";

export const metadata: Metadata = {
  title: "HK / GBA Spatial & Transport Analytics — StoryMap Presentation",
  description:
    "Shenzhen–Hong Kong cross-border Metro-Bus commuting optimization (URBA6008) and Hong Kong rental premium vs. income spatial mismatch MGWR study (MDUM1010).",
};

const CONTENT: StoryMapContent = {
  number: "06",
  year: "2025–2026",
  domain: {
    en: "HKU MSc Spatial & Transport Analytics · StoryMap",
    zh: "香港大学空间计量与交通分析 · StoryMap 汇报",
  },
  title: {
    en: "Cross-Border GBA Transit Coupling & HK Rental Spatial Mismatch",
    zh: "深港跨境轨交巴士耦合优化与香港租金空间错配建模",
  },
  subtitle: {
    en: "Two Hong Kong & Greater Bay Area quantitative studies from HKU's Master of Digital Urban Management programme—bridging multimodal cross-border commuting and urban housing equity.",
    zh: "精选自香港大学数字城市管理硕士（MDUM）的两项实证空间研究，分别聚焦深港多式联运通勤走廊识别与香港住宅租金溢价—收入空间错配。",
  },
  role: {
    en: "Co-Lead Researcher & Spatial Modeller · HKU MDUM",
    zh: "核心研究员与空间建模 · 香港大学数字城市管理硕士",
  },
  methods: "MGWR · Gradient Boosting · Bivariate Moran's I · Network Betweenness · 300 m Isochrones · NetworkX",
  outcome: {
    en: "MGWR R² = 0.9103 · 31.29% HL Mismatch Hotspots · Dual SZ–HK Corridors",
    zh: "MGWR 解释度 R² = 0.9103 · 识别 31.29% 错配热点与深港东西次级走廊",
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
      en: "Diagnosing Structural Friction Across Mobility Networks & Housing Markets",
      zh: "透视香港与大湾区交通走廊与住房市场的双维结构性失衡",
    },
    paragraphs: [
      {
        en: "High-density cross-border regions concentrate immense socio-economic energy along rail backbones while leaving peripheral interchanges and lower-income neighbourhoods absorbing disproportionate commuting and housing burdens.",
        zh: "在高度密集的深港都市圈，要素高度沿骨干轨交集聚，而次级口岸接驳洼地与低收入高租金社区往往承担着隐性的通勤阻力与居住成本挤压。",
      },
      {
        en: "Across two HKU MSc empirical investigations (URBA6008 & MDUM1010), we pair network graph centrality, 250 m–500 m spatial grids, Gradient Boosting benchmarks, and Multiscale Geographically Weighted Regression (MGWR) to diagnose where infrastructure and affordability diverge.",
        zh: "依托港大 URBA6008 与 MDUM1010 两门核心课程，研究综合网络介数中心性、精细空间网格、梯度提升回归（GBR）与多尺度地理加权回归（MGWR），精准测度跨境接驳断点与租金溢价空间错配。",
      },
    ],
    stats: [
      {
        value: "0.9103",
        label: { en: "MGWR R² (Adj. R² 0.8872)", zh: "MGWR 模型 R²（调整后 0.8872）" },
      },
      {
        value: "31.29%",
        label: { en: "High-Rent / Low-Income Grids", zh: "高溢价—低收入（HL）错配网格" },
      },
      {
        value: "300 m",
        label: { en: "Port Bus–Metro Isochrones", zh: "三大口岸公交-地铁接驳等时圈" },
      },
    ],
    sideMedia: {
      src: "/images/projects/hkgba-corridor-framework.png",
      alt: {
        en: "Northern Metropolis and Harbour Metropolis conceptual spatial corridor framework",
        zh: "香港北部都会区、维港都会区与跨境东西走廊概念框架图",
      },
      caption: {
        en: "Hong Kong 2030+ & Northern Metropolis corridor context framing cross-border mobility and jobs–housing allocation.",
        zh: "衔接香港《2030+》与北部都会区战略的东西走廊、科技走廊及跨境口岸网络基底。",
      },
      lightMat: true,
    },
  },
  chapters: [
    {
      id: "ch1-gba-transit",
      number: "01",
      title: {
        en: "Study A: Shenzhen–Hong Kong Metro–Bus Cross-Border Commuting (URBA6008)",
        zh: "研究 A：深港“深圳地铁 + 香港巴士”跨境通勤网络耦合与优化",
      },
      subtitle: {
        en: "Network betweenness centrality, 300 m port isochrones, and jobs–housing impedance modelling.",
        zh: "聚焦皇岗、莲塘与深圳湾口岸，诊断非直达轨道覆盖区的跨境“交通洼地”与职住阻抗。",
      },
      sidecarSlides: [
        {
          id: "slide-gba-framework",
          badge: { en: "Regional Corridors", zh: "区域跨境走廊" },
          heading: {
            en: "Beyond Direct Rail: Hybrid 'Shenzhen Metro + Hong Kong Bus' Chains",
            zh: "直达高铁之外：依赖“深圳地铁 + 香港巴士”联运的边缘通勤带",
          },
          narrative: [
            {
              en: "While cross-border heavy rail (Lo Wu, Lok Ma Chau, Express Rail Link) carries core trunk volumes, peripheral residential and employment clusters rely heavily on hybrid Shenzhen Metro + Hong Kong franchised bus transfers.",
              zh: "除东铁线与广深港高铁承担的主干客流外，深港东西翼大量居民依赖“深圳地铁 + 跨境口岸 + 香港巴士”的混合接驳链条。",
            },
            {
              en: "Anchored around Hong Kong's Western Economic Corridor, Eastern Knowledge & Technology Corridor, and the Northern Metropolis development axes.",
              zh: "研究将多式联运评估嵌入北部都会区、西部经济走廊与东部创科走廊的空间格局中，对接 2035 年跨境 OD 需求预判。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "Key Port Gateways", zh: "核心研究口岸" },
              outcome: { en: "Huanggang · Liantang · SZ Bay", zh: "皇岗 · 莲塘 · 深圳湾" },
              tone: "sky",
            },
          ],
          caption: {
            en: "Regional spatial framework linking Shenzhen ports with Hong Kong's three metro-metropolis zones.",
            zh: "深港跨境口岸与香港北部都会区、东西部双走廊耦合概念框架。",
          },
          media: {
            src: "/images/projects/hkgba-corridor-framework.png",
            alt: {
              en: "Regional corridor framework between Shenzhen and Hong Kong",
              zh: "深港跨境双走廊空间概念图",
            },
            lightMat: true,
          },
        },
        {
          id: "slide-gba-betweenness",
          badge: { en: "Betweenness Centrality", zh: "网络介数中心性" },
          heading: {
            en: "Two Secondary Cross-Border Spines Emerge at 1 km Bus Network Distance",
            zh: "1 km 巴士路网介数分析揭示东西两条互补跨境通勤次走廊",
          },
          narrative: [
            {
              en: "Constructed an integrated Shenzhen–Hong Kong public transport graph and computed 1 km-cutoff betweenness centrality across franchised bus and rail links.",
              zh: "在城市交通网络图谱上测算 1 km 搜索半径下的公交线路介数中心性，量化各路段在跨区中转中的结构枢纽权重。",
            },
            {
              en: "Results pinpoint secondary commuting spines anchored at Shenzhen Bay (west) and Liantang (east), exposing underserved boundary 'traffic depressions' between 300 m port isochrones and POI demand.",
              zh: "介数热力清晰凸显深圳湾（西翼）与莲塘（东翼）两条次级联络脊线，并结合 300m 口岸等时圈与 POI 耦合识别出接驳“交通洼地”。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "Western Secondary Axis", zh: "西部次级通道" },
              outcome: { en: "Shenzhen Bay Spine", zh: "深圳湾口岸走廊" },
              tone: "accent",
            },
            {
              prompt: { en: "Eastern Secondary Axis", zh: "东部次级通道" },
              outcome: { en: "Liantang Port Link", zh: "莲塘口岸走廊" },
              tone: "sky",
            },
          ],
          caption: {
            en: "Network Betweenness Analysis (1 km bus route radius) across Shenzhen and Hong Kong boundaries.",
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
          id: "slide-gba-scope",
          badge: { en: "250 m Grid & Scope", zh: "研究范围与 250m 网格" },
          heading: {
            en: "Connecting Transit Impedance (ICT) & Station Accessibility (ATS) to Jobs–Housing Balance",
            zh: "构建车站可达性（ATS）与出行阻抗指数（ICT）指导职住空间配置",
          },
          narrative: [
            {
              en: "Projected census, employment POIs, NDVI, road density, and transit nodes onto 250 m × 250 m grids across Hong Kong Island, Kowloon, New Territories, and Lantau.",
              zh: "在覆盖全港的 250 m × 250 m 网格尺度整合人口普查、就业点、NDVI 与公交地铁站密度，同步衍生香港 MTR 95 站 / 103 边 NetworkX 拓扑与 ~200 城 GBFS 微出行分析。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "MTR NetworkX Graph", zh: "香港地铁拓扑建模" },
              outcome: { en: "95 Nodes / 103 Edges", zh: "95 站 / 103 条边" },
              tone: "neutral",
            },
            {
              prompt: { en: "Micromobility Extension", zh: "微出行时空建模" },
              outcome: { en: "~200 GBFS Systems", zh: "约 200 城 GBFS 数据" },
              tone: "sky",
            },
          ],
          caption: {
            en: "Territory-wide Hong Kong boundary scope and Shenzhen adjacency at 1:555,763.",
            zh: "香港全域分界与深圳接壤研究范围底图。",
          },
          media: {
            src: "/images/projects/hkgba-scope.png",
            alt: {
              en: "Hong Kong study scope map adjacent to Shenzhen",
              zh: "香港研究范围与深圳毗邻区位图",
            },
            lightMat: true,
          },
        },
      ],
      wideFigure: {
        badge: { en: "Methodology Pipeline", zh: "URBA6008 研究技术路线" },
        title: {
          en: "Four-Stage Pipeline: Multi-Source Grids → ATS / ICT Indices → GWR → Planning Intervention",
          zh: "四阶段研究链路：多源 250m 网格 → ATS/ICT 指数构建 → GWR 模型 → 职住平衡干预",
        },
        src: "/images/projects/hkgba-jobs-housing-method.png",
        alt: {
          en: "URBA6008 Jobs-Housing balance analytical framework",
          zh: "URBA6008 职住平衡空间回归分析框架图",
        },
        caption: {
          en: "Structured workflow connecting census, NDVI, POI, ATS, and ICT metrics into GWR forecasting and urban-level interventions.",
          zh: "串联人口就业网格、植被与路网指标、可达性/阻抗模型至 GWR 与规划层级干预策略的技术路线。",
        },
        lightMat: true,
      },
    },
    {
      id: "ch2-rental-mismatch",
      number: "02",
      title: {
        en: "Study B: HK Rental Location Premium vs. Income Spatial Mismatch (MDUM1010)",
        zh: "研究 B：香港租金区位溢价与居民收入空间错配建模（ML + MGWR）",
      },
      subtitle: {
        en: "Separating structural dwelling prices from external location premiums, then regressing spatial drivers with MGWR.",
        zh: "先以梯度提升回归剥离物理属性与外部区位溢价，再结合 MGWR 与双变量 Moran's I 定位高溢价低收入热点。",
      },
      sidecarSlides: [
        {
          id: "slide-gb-rent",
          badge: { en: "Gradient Boosting", zh: "基准租金机器学习预测" },
          heading: {
            en: "Predicted Rental Distribution Across 500 m × 500 m LOOCV Grids (R² = 0.818)",
            zh: "在 LOOCV 优化的 500m 渔网构建梯度提升租金模型（R² = 0.818）",
          },
          narrative: [
            {
              en: "Trained a Gradient Boosting regressor using intrinsic dwelling features (size, floor, age) across LOOCV-optimised 500 m × 500 m grids (R² = 0.818) to establish a baseline rental surface.",
              zh: "在经留一交叉验证（LOOCV）优化的 500 m × 500 m 网格上，利用房屋面积、楼层与楼龄等物理特征训练 Gradient Boosting 基准模型（R² = 0.818）。",
            },
            {
              en: "Subtracting physical benchmark predictions from market rents isolates pure external 'Overprice' driven by transit access, schools, parks, and CBD proximity.",
              zh: "将实际租金与物理基准预测值相减，分离出纯粹由交通、名校、公园及核心商圈等外部区位赋权产生的“区位溢价（Overprice）”。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "Benchmark ML R²", zh: "基准 ML 模型解释度" },
              outcome: { en: "R² = 0.818", zh: "R² = 0.818" },
              tone: "sky",
            },
          ],
          caption: {
            en: "Predicted baseline residential rental spatial surface ($/sqft) across Hong Kong.",
            zh: "机器学习模型预测的香港住宅网格基准租金分布（$/sqft）。",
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
          badge: { en: "Income Baseline", zh: "网格居民收入格局" },
          heading: {
            en: "Contrasting Household Income Distribution Against Location Overprice",
            zh: "叠加网格平均家庭收入面，检验区位溢价的支付负担分布",
          },
          narrative: [
            {
              en: "While high-income clusters align predictably with Mid-Levels, Pok Fu Lam, and Kowloon Tong, significant pockets of high rental overprice spill over into lower-income inner-urban and new-town transit hubs.",
              zh: "对比发现高收入网格主要集聚在半山、薄扶林与九龙塘一带，但大量高区位溢价已显著外溢至低收入旧区与新市镇轨交节点。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "Income Range", zh: "网格平均收入跨度" },
              outcome: { en: "HK$16.8k–155k", zh: "HK$16,800–155,010" },
              tone: "neutral",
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
          badge: { en: "MGWR Diagnostics", zh: "MGWR 多尺度回归" },
          heading: {
            en: "MGWR Explains 91.03% of Residual Location Premium Heterogeneity",
            zh: "MGWR 对区位溢价空间异质性解释度跃升至 R² = 0.9103",
          },
          narrative: [
            {
              en: "Compared with global OLS and single-bandwidth GWR, Multiscale Geographically Weighted Regression (MGWR) captures varying spatial bandwidths across railway, CBD, school, clinic, and park covariates (R² = 0.9103, Adj. R² = 0.8872).",
              zh: "相比全局 OLS 与固定带宽 GWR，MGWR 允许地铁站、CBD 距离、中小学与医院公园等不同因子在各自最佳尺度发挥作用，拟合优度提升至 R² = 0.9103（调整后 0.8872）。",
            },
            {
              en: "Standardised residual mapping confirms spatially random error structure with minimal unexplained local clustering.",
              zh: "标准化残差空间分布随机均匀，验证模型充分吸收了空间自相关效应。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "MGWR Goodness of Fit", zh: "MGWR 模型解释度" },
              outcome: { en: "R² = 0.9103 (Adj. 0.8872)", zh: "R² = 0.9103 (Adj. 0.8872)" },
              tone: "accent",
            },
            {
              prompt: { en: "HL Affordability Mismatch", zh: "高溢价低收入错配占比" },
              outcome: { en: "31.29% HL Grids", zh: "31.29% HL 网格" },
              tone: "accent",
            },
          ],
          caption: {
            en: "MGWR standardized residual surface across Hong Kong 500 m grids.",
            zh: "MGWR 标准化残差空间检验分布图。",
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
          en: "Comparing Pure Location Overprice vs. Overprice–Income Mismatch (HH / HL / LH / LL)",
          zh: "对比「纯区位溢价 Overprice」与「溢价-收入双变量错配（HH / HL / LH / LL）」",
        },
        description: {
          en: "Notice how high location premiums (dark blue, left) map directly into coral-red HL (High-Overprice / Low-Income) mismatch grids (right) across inner Kowloon and New Territories rail hubs—accounting for 31.29% of study grids.",
          zh: "拖动中间滑块对比左右图层：可见左图深蓝色高区位溢价带，在九龙旧城与新界新市镇铁路沿线直接转化为右图珊瑚红色的“高溢价—低收入（HL）”错配网格（占比 31.29%）。",
        },
        interactiveHint: {
          en: "Drag the center handle left or right to swipe between the two synchronized spatial layers.",
          zh: "左右拖动中间滑块，实时对照两组同尺度的香港网格空间格局。",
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
          en: "Residuals center symmetrically around zero across predicted price bands, confirming robust calibration.",
          zh: "残差在各预测价格区间内围绕 0 值均匀分布，未见显著异方差偏移。",
        },
        lightMat: true,
      },
    },
  ],
  conclusion: {
    number: "03",
    heading: {
      en: "Conclusions & Urban Policy Implications for Hong Kong & GBA",
      zh: "研究结论与香港 / 大湾区空间规划政策启示",
    },
    media: {
      src: "/images/projects/hkgba-hk-density.png",
      alt: {
        en: "High-density residential towers in Hong Kong",
        zh: "香港高密度住宅立面实景",
      },
      caption: {
        en: "High-density vertical living amplifies both transit-access dependence and location-premium disparity.",
        zh: "高密度垂直城市肌理放大了居住区对轨交接驳与公共资源区位溢价的敏感度。",
      },
      lightMat: false,
    },
    takeaways: [
      {
        title: {
          en: "1. Targeted Feeder Bus Optimisation in Boundary 'Traffic Depressions'",
          zh: "精准补强深圳湾与莲塘口岸接驳洼地",
        },
        body: {
          en: "Rather than uniform fleet expansion, prioritising cross-border franchised bus frequencies inside underserved 300 m port isochrones along the Shenzhen Bay and Liantang corridors lifts effective peripheral access ahead of Northern Metropolis completions.",
          zh: "在北部都会区轨道远期全线通车前，优先加密深圳湾与莲塘口岸 300m 等时圈外围“交通洼地”的巴士接驳频次，能以更低边际成本拉齐东西两翼跨境通勤效率。",
        },
      },
      {
        title: {
          en: "2. Differentiating Wealth-Driven (HH) vs. Burdened (HL) Transit Hubs",
          zh: "区分高收入集聚（HH）与高溢价负担（HL）轨交站点",
        },
        body: {
          en: "With 31.29% of grids showing High-Overprice / Low-Income (HL) mismatch, transit-oriented redevelopment must pair connectivity upgrades with dedicated affordable rental quotas—preventing amenity capitalisation from displacing existing low-income households.",
          zh: "高达 31.29% 的网格落入“高租金溢价—低收入（HL）”错配区，警示以 TOD 为导向的旧区更新与新市镇建设必须同步配建可负担租赁住房配额，防止公共设施资本化加剧底层居住挤压。",
        },
      },
      {
        title: {
          en: "3. Multi-Scale Spatial Modelling as Decision Support",
          zh: "多尺度空间回归作为动态规划决策底座",
        },
        body: {
          en: "Combining ML price-residual extraction with MGWR multi-bandwidth coefficients provides urban planners and developers a transparent audit of which amenities drive local overprice versus territory-wide rent shifts.",
          zh: "“机器学习剥离基准 + MGWR 解构多尺度外部性”的方法组合，为规划师与空间智能决策提供了可解释的量化诊断依据。",
        },
      },
    ],
  },
  references: [
    "HKU URBA6008 Group Study (2025): Cross-Border Metro–Bus Commuting Coupling & Jobs–Housing Spatial Optimization Across Shenzhen and Hong Kong.",
    "HKU MDUM1010 Group Study (2025): Spatial Mismatch Between Rental Location Premiums and Household Income in Hong Kong (GBR + MGWR + Bivariate Moran's I).",
    "HKU URBA6004 Transport Analytics: ~200 Global GBFS Micromobility Intraday Turnover Analysis & Hong Kong MTR 95-Node NetworkX Graph.",
  ],
};

export default function HkGbaSpatialAnalyticsPage() {
  return <StoryMapTemplate content={CONTENT} />;
}
