import type { Metadata } from "next";
import { CaseStudyTemplate, type CaseStudyContent } from "@/components/work/CaseStudyTemplate";

export const metadata: Metadata = {
  title: "ML-Driven Urban Facility Site Selection — ICCREM 2024 & Challenge Cup",
  description:
    "First-author ICCREM 2024 paper combining 2SFCA accessibility and Random Forest regression across 8,625 Guangzhou urban grids, extended to public EV charging site selection.",
};

const CONTENT: CaseStudyContent = {
  number: "06",
  year: "2024",
  domain: {
    en: "ICCREM 2024 First-Author Paper · 14th Challenge Cup Bronze",
    zh: "ICCREM 2024 一作论文 · 第十四届挑战杯校级铜奖",
  },
  title: {
    en: "ML-Driven Urban Facility Site Selection: Fresh Retail & EV Charging",
    zh: "基于多源大数据与机器学习的城市设施选址预测（生鲜零售 & 新能源充电桩）",
  },
  subtitle: {
    en: "Combining 15-minute community-life circle theory, Two-Step Floating Catchment Area (2SFCA), and Random Forest regression to quantify spatial supply–demand gaps at 200 m × 200 m resolution.",
    zh: "融合“15 分钟社区生活圈”理论、两步移动搜索法（2SFCA）与随机森林机器学习模型，在 200m×200m 微观网格尺度量化供需匹配缺口并拓展至新能源充电桩选址。",
  },
  role: {
    en: "First Author (ICCREM 2024) & Spatial Modelling Lead (Challenge Cup)",
    zh: "一作（ICCREM 2024 国际会议论文）& 空间建模负责人（挑战杯）",
  },
  methods: "Python (Scikit-learn) · Random Forest · ArcGIS 2SFCA · Kriging · AMap API · WorldPop",
  outcome: {
    en: "Published First-Author Paper (R² = 0.809, MAE = 5.58); Bronze Award at 14th Challenge Cup",
    zh: "发表英文一作论文（验证集 R² = 0.809，MAE = 5.58）；获第十四届挑战杯校级铜奖",
  },
  heroFigure: {
    src: "/images/projects/fresh-retail-cover.png",
    alt: {
      en: "Two-step floating catchment accessibility methodology and Guangzhou grid maps",
      zh: "广州生鲜零售两步移动搜索可达性方法与空间格局图",
    },
    caption: {
      en: "2SFCA supply–demand matching across 8,625 grids (200 m × 200 m) covering Yuexiu, Liwan, Haizhu, and Tianhe districts in Guangzhou (785.44 km²).",
      zh: "覆盖广州越秀、荔湾、海珠、天河中心四区（785.44 km²、8,625 个 200m 网格）的两步移动搜索可达性与供需匹配度测算。",
    },
  },
  actions: [
    {
      label: { en: "Download ICCREM Paper PDF", zh: "下载一作论文全文 PDF" },
      href: "/docs/iccrem-2024-fresh-retail.pdf",
      external: true,
      primary: true,
    },
  ],
  sections: [
    {
      number: "01",
      title: {
        en: "Multi-Source Spatial Data & Custom Travel Convenience Index (TCI)",
        zh: "多源城市大数据整合与自定义出行便利度指数（TCI）",
      },
      paragraphs: [
        {
          en: "Focusing on Guangzhou's four central districts, I integrated 3,118 offline fresh retail facilities, 134,849 AMap POIs, 125,908 AOIs, WorldPop population grids, OpenStreetMap weighted road density, and Kriging-interpolated housing/rental surfaces across 13 explanatory features within a 1 km (15-min walk) life circle.",
          zh: "研究整合 3,118 家线下生鲜零售网点、134,849 条高德 POI、125,908 条 AOI、WorldPop 人口网格、OSM 路网密度与克里金插值房价/租金数据，围绕 1 km（15 分钟生活圈）服务半径构建 13 维选址特征矩阵。",
        },
        {
          en: "Using AMap route-planning APIs, I formulated the Travel Convenience Index (TCI) measuring real-network path distance versus straight-line Euclidean distance to capture real pedestrian/transit friction.",
          zh: "结合高德路径规划 API 定义出行便利度指数（TCI），量化真实路网绕行距离与直线距离的比值，更准确反映居民前往生鲜网点的实际通勤阻力。",
        },
      ],
    },
    {
      number: "02",
      title: {
        en: "Random Forest Supply–Demand Prediction (R² = 0.809)",
        zh: "随机森林回归预测与驱动因子重要性解析（R² = 0.809）",
      },
      paragraphs: [
        {
          en: "High-accessibility grids (4,723 of 8,625) served as the equilibrium benchmark training set for a 5-fold cross-validated Scikit-learn Random Forest regressor. Feature importance pinpointed Commercial Residential Density (26.97%), Residential Density (25.83%), Travel Convenience Index (18.16%), Food Service Density (16.57%), and Road Network Density (7.29%) as top spatial drivers.",
          zh: "研究选取 4,723 个高可达性网格作为均衡基准训练集，构建 5 折交叉验证的 Random Forest 回归模型（验证集 R² = 0.809，MAE = 5.58）。结果显示商住区密度（26.97%）、出行便利度 TCI（18.16%）与餐饮协同密度（16.57%）是决定网点布局的核心因子。",
        },
      ],
      figures: [
        {
          src: "/images/projects/fresh-retail-rf.png",
          alt: {
            en: "Random forest feature matrix, TCI formula, and model accuracy metrics",
            zh: "随机森林特征体系、TCI 公式与模型精度指标",
          },
          caption: {
            en: "13-feature spatial matrix, Travel Convenience Index formulation, and Random Forest validation metrics (R² = 0.809, MSE = 69.54, MAE = 5.58).",
            zh: "13 维选址指标体系、TCI 计算公式与随机森林模型验证结果（R² = 0.809）。",
          },
        },
      ],
    },
    {
      number: "03",
      title: {
        en: "Extension to Public EV Charging-Station Site Selection (14th Challenge Cup)",
        zh: "方法迁移：新能源公共充电桩智能选址与分层运营（挑战杯铜奖）",
      },
      paragraphs: [
        {
          en: "Extending the same spatial ML pipeline to urban mobility infrastructure, I led GIS + Python Random Forest demand modelling for public EV charging stations—pairing grid-level site optimization with a tiered pricing and operating strategy for high-density urban districts.",
          zh: "我将这套“多源空间数据 + 2SFCA + 随机森林”选址框架进一步迁移至新能源基础设施领域，构建公共充电桩选址与需求预测模型，并配套分层定价与运营闭环策略，获第十四届挑战杯校级铜奖。",
        },
      ],
    },
  ],
};

export default function FreshRetailMlPage() {
  return <CaseStudyTemplate content={CONTENT} />;
}
