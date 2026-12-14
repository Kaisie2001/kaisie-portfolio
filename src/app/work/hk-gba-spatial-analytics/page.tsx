import type { Metadata } from "next";
import { CaseStudyTemplate, type CaseStudyContent } from "@/components/work/CaseStudyTemplate";

export const metadata: Metadata = {
  title: "HK / GBA Spatial & Transport Analytics — HKU MSc Selected Studies",
  description:
    "Shenzhen–Hong Kong cross-border Metro-Bus commuting optimization (URBA6008) and Hong Kong rental premium vs. income spatial mismatch MGWR study (MDUM1010).",
};

const CONTENT: CaseStudyContent = {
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
  subtitle: {
    en: "Two rigorous Hong Kong & Greater Bay Area empirical studies from HKU's Master of Digital Urban Management programme—covering cross-border multimodal transport planning and urban housing affordability.",
    zh: "精选自香港大学数字城市管理硕士阶段的两项香港及大湾区硬核实证研究，聚焦跨境多式联运网络优化与香港居住可负担性空间错配。",
  },
  role: {
    en: "Co-Lead Researcher & Spatial Modeller · HKU MDUM",
    zh: "核心研究员与空间建模 · 香港大学数字城市管理硕士",
  },
  methods: "MGWR · Gradient Boosting · Bivariate Moran's I · Network Betweenness Centrality · 300m Isochrones · NetworkX",
  outcome: {
    en: "MGWR R² = 0.9103 isolating 31.29% affordability mismatch grids; identified SZ-HK western/eastern secondary corridors",
    zh: "MGWR 解释度 R² = 0.9103 并识别 31.29% 错配热点；定量识别深港东西部次级通勤走廊与“交通洼地”",
  },
  heroFigure: {
    src: "/images/projects/szhk-commuting.png",
    alt: {
      en: "Shenzhen and Hong Kong public transport network betweenness centrality map",
      zh: "深港跨境公交与地铁网络介数中心性空间图",
    },
    caption: {
      en: "Cross-border network betweenness centrality revealing secondary Shenzhen–Hong Kong commuting corridors through Shenzhen Bay and Liantang ports.",
      zh: "深港跨境公共交通网络介数中心性分析，揭示深圳湾与莲塘口岸支撑的东西两条互补通勤走廊。",
    },
  },
  sections: [
    {
      number: "01",
      title: {
        en: "Study A: Shenzhen–Hong Kong Metro–Bus Cross-Border Commuting (URBA6008)",
        zh: "研究 A：深港“深圳地铁 + 香港巴士”跨境通勤网络耦合与优化",
      },
      paragraphs: [
        {
          en: "While cross-border rail carries the primary passenger backbone, peripheral zones rely heavily on hybrid 'Shenzhen Metro + Hong Kong Bus' chains. Focusing on Huanggang, Liantang, and Shenzhen Bay ports, we combined 300 m isochrone coverage, betweenness centrality, Kriging interpolation, and POI demand coupling to identify underserved 'traffic depressions' and inform 2035 OD forecasting and Northern Metropolis housing allocation.",
          zh: "针对轨道直达覆盖之外的跨境通勤需求，研究聚焦皇岗、莲塘与深圳湾三大口岸，综合 300 m 等时圈、网络介数中心性、克里金插值与 POI 供需耦合分析，识别跨境“交通洼地”，为 2035 年 OD 预测与香港北部都会区住房空间配置提供实证依据。",
        },
      ],
    },
    {
      number: "02",
      title: {
        en: "Study B: Spatial Mismatch Between Rental Premiums & Income in Hong Kong (MDUM1010)",
        zh: "研究 B：香港租金溢价与居民收入空间错配（ML + MGWR）",
      },
      paragraphs: [
        {
          en: "To separate physical unit attributes from external location premiums, we trained a Gradient Boosting benchmark rent model (R² = 0.818) across LOOCV-optimized 500 m × 500 m grids, then explained the residual location premium using Multiscale Geographically Weighted Regression (MGWR, R² = 0.9103, Adj. R² = 0.8872).",
          zh: "为剥离房屋自身物理属性与外部区位溢价，研究先在 LOOCV 优化的 500 m 渔网尺度构建 Gradient Boosting 基准租金模型（R² = 0.818），再通过多尺度地理加权回归（MGWR，R² = 0.9103）解析空间异质性驱动因子。",
        },
      ],
      bullets: [
        {
          en: "Bivariate Moran's I detected 31.29% High-Premium / Low-Income (HL) mismatch grids concentrated around new-town rail hubs and regenerating inner-city districts.",
          zh: "双变量 Moran's I 识别出 31.29% 的“高租金溢价—低居民收入（HL）”网格，主要集聚于新市镇轨道站点周边与旧城更新片区。",
        },
        {
          en: "Also extended spatial network analytics in URBA6004: intraday turnover modeling across ~200 US GBFS micromobility systems and a 95-station / 103-edge NetworkX topology of the Hong Kong MTR.",
          zh: "在 URBA6004 交通分析中进一步完成 ~200 个城市 GBFS 共享微出行系统日内周转率时空建模，以及 95 站 / 103 条边的香港 MTR NetworkX 拓扑建模。",
        },
      ],
      figures: [
        {
          src: "/images/projects/rental-mismatch.png",
          alt: {
            en: "Predicted rental price spatial distribution across Hong Kong",
            zh: "香港分网格租金预测空间分布图",
          },
          caption: {
            en: "Predicted rental distribution ($/sqft) across Hong Kong residential grids prior to MGWR location-premium decomposition.",
            zh: "基于机器学习模型测算的香港住宅网格租金空间分布（$/sqft）。",
          },
        },
      ],
    },
  ],
};

export default function HkGbaSpatialAnalyticsPage() {
  return <CaseStudyTemplate content={CONTENT} />;
}
