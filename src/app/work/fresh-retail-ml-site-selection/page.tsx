import type { Metadata } from "next";
import { StoryMapTemplate, type StoryMapContent } from "@/components/work/StoryMapTemplate";

export const metadata: Metadata = {
  title: "ML-Driven Urban Facility Site Selection — StoryMap Presentation",
  description:
    "First-author ICCREM 2024 paper combining 2SFCA accessibility and Random Forest regression across 8,625 Guangzhou urban grids, extended to public EV charging site selection.",
};

const CONTENT: StoryMapContent = {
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
  subtitle: {
    en: "Combining 15-minute community-life circle theory, Two-Step Floating Catchment Area (2SFCA), and Random Forest regression across 8,625 Guangzhou urban grids (200 m × 200 m).",
    zh: "融合“15 分钟社区生活圈”理论、两步移动搜索法（2SFCA）与随机森林机器学习模型，在广州 8,625 个 200m×200m 微观网格量化供需匹配缺口并拓展至新能源充电桩选址。",
  },
  role: {
    en: "First Author (ICCREM 2024) & Spatial Modelling Lead (Challenge Cup)",
    zh: "一作（ICCREM 2024 国际会议）& 空间建模负责人（挑战杯）",
  },
  methods: "Python (Scikit-learn) · Random Forest · ArcGIS 2SFCA · Kriging · AMap API · WorldPop",
  outcome: {
    en: "R² = 0.809, MAE = 5.58 · Published First-Author Paper & Challenge Cup Bronze",
    zh: "R² = 0.809，MAE = 5.58 · 发表英文一作论文 & 挑战杯校级铜奖",
  },
  coverMedia: {
    src: "/images/projects/fresh-retail-cover.png",
    alt: {
      en: "Random Forest estimated fresh retail supply gap across Guangzhou central districts",
      zh: "广州中心四区随机森林预测生鲜零售供给缺口空间分布图",
    },
    lightMat: true,
    fit: "contain",
  },
  actions: [
    {
      label: { en: "Download ICCREM Paper PDF", zh: "下载一作论文全文 PDF" },
      href: "/docs/iccrem-2024-fresh-retail.pdf",
      external: true,
      primary: true,
    },
  ],
  executiveSummary: {
    heading: {
      en: "Quantifying Supply–Demand Gaps Inside the 15-Minute Community Life Circle",
      zh: "在 15 分钟社区生活圈尺度量化城市设施“供需均衡与缺口”",
    },
    paragraphs: [
      {
        en: "Traditional retail and public infrastructure planning relies on coarse administrative averages that mask neighbourhood-level underserved pockets. Taking Guangzhou's four central districts (Yuexiu, Liwan, Haizhu, and Tianhe, 785.44 km²) as the testbed, this study discretises the urban fabric into 8,625 fishnet grids (200 m × 200 m).",
        zh: "传统商业与市政设施选址常依赖宏观街道均值，难以识别微尺度下的结构性供给不足。本研究选取广州越秀、荔湾、海珠、天河中心四区（785.44 km²），在 200 m × 200 m 的 8,625 个精细渔网单元内开展微观供需匹配测算。",
      },
      {
        en: "By extracting real-network path friction via AMap APIs into a custom Travel Convenience Index (TCI) and training a 5-fold cross-validated Random Forest regressor on equilibrium grids, the model predicts rational facility capacity for underserved blocks.",
        zh: "通过高德路径规划 API 构建出行便利度指数（TCI）刻画真实路网绕行阻力，并以高可达性网格作为均衡样本训练 5 折交叉验证随机森林回归模型，从而精准反演供需失衡网格的合理补位规模。",
      },
    ],
    stats: [
      {
        value: "8,625",
        label: { en: "200 m × 200 m Urban Grids", zh: "200 m × 200 m 微观网格" },
      },
      {
        value: "134,849",
        label: { en: "AMap POIs + 3,118 Stores", zh: "高德 POI 与 3,118 实体网点" },
      },
      {
        value: "0.809",
        label: { en: "Random Forest R² (MAE 5.58)", zh: "随机森林验证 R²（MAE 5.58）" },
      },
    ],
    sideMedia: {
      src: "/images/projects/fresh-retail-study-area.png",
      alt: {
        en: "Guangzhou four central districts study scope",
        zh: "广州中心四区研究范围图",
      },
      caption: {
        en: "Study area spanning Yuexiu, Liwan, Haizhu, and Tianhe districts (785.44 km²).",
        zh: "研究范围覆盖广州越秀、荔湾、海珠、天河中心四区（785.44 km²）。",
      },
      lightMat: true,
    },
  },
  chapters: [
    {
      id: "ch1-data-2sfca",
      number: "01",
      title: {
        en: "Multi-Source Spatial Data & Baseline 2SFCA Accessibility",
        zh: "多源城市大数据整合与 2SFCA 基准可达性测度",
      },
      subtitle: {
        en: "Measuring real pedestrian and transit friction across 1 km community-life circles.",
        zh: "融合人口、路网、租金与高德真实路径耗时，刻画 1 km 生活圈空间可达性。",
      },
      sidecarSlides: [
        {
          id: "slide-study-area",
          badge: { en: "Study Extent & Matrix", zh: "研究范围与特征库" },
          heading: {
            en: "13 Explanatory Features Across Four Urban Dimensions",
            zh: "构建 4 大维度、13 项指标的空间选址特征矩阵",
          },
          narrative: [
            {
              en: "Integrated 3,118 deduplicated offline fresh retail outlets with 134,849 AMap POIs, 125,908 AOIs, WorldPop 100 m population grids, OSM weighted road density, and Kriging-interpolated housing and rental surfaces.",
              zh: "整合去重后的 3,118 家线下生鲜零售网点、134,849 条高德 POI、125,908 条 AOI、WorldPop 人口网格、OSM 路网密度及克里金插值房价租金数据。",
            },
            {
              en: "Formulated the Travel Convenience Index (TCI) using AMap real-network path distance relative to Euclidean distance inside each 1 km neighbourhood radius.",
              zh: "结合高德路径规划 API 定义出行便利度指数（TCI），以真实路网通行距离与直线距离之比修正传统缓冲区对路网阻隔的忽略。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "Life Circle Search Radius", zh: "社区生活圈搜索半径" },
              outcome: { en: "1 km (15-min walk)", zh: "1 km（15 分钟步行）" },
              tone: "sky",
            },
            {
              prompt: { en: "Spatial Grid Unit", zh: "微观空间分析单元" },
              outcome: { en: "200 m × 200 m", zh: "200 m × 200 m" },
              tone: "neutral",
            },
          ],
          caption: {
            en: "Central Guangzhou boundary and transport skeleton anchoring the 8,625-grid matrix.",
            zh: "广州中心四区行政边界、路网骨架与城市中心区位格局。",
          },
          media: {
            src: "/images/projects/fresh-retail-study-area.png",
            alt: {
              en: "Central Urban Area of Guangzhou study map",
              zh: "广州中心城区研究范围图",
            },
            lightMat: true,
          },
        },
        {
          id: "slide-2sfca",
          badge: { en: "2SFCA Accessibility", zh: "两步移动搜索结果" },
          heading: {
            en: "Uneven Spatial Accessibility Across Historic & Rapid-Growth Districts",
            zh: "历史老城区与新建居住片区呈现显著的 2SFCA 可达性梯度分异",
          },
          narrative: [
            {
              en: "Using store floor area as supply capacity and WorldPop grids as local demand within a 1 km Gaussian catchment, Two-Step Floating Catchment Area (2SFCA) scores quantify baseline service equity.",
              zh: "以网点营业面积表征供给能力、网格人口表征需求规模，在 1 km 生活圈内运行两步移动搜索法（2SFCA），生成全域可达性得分分布。",
            },
            {
              en: "High-accessibility benchmark grids (4,723 of 8,625) exhibit mature road connectivity and balanced retail-to-population ratios, forming the equilibrium reference set for machine learning.",
              zh: "4,723 个高可达性网格率先达到供需相对均衡，被筛选为机器学习模型的基准训练集，用来学习“合理选址环境”的特征映射规律。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "Equilibrium Training Grids", zh: "高可达性均衡训练网格" },
              outcome: { en: "4,723 / 8,625", zh: "4,723 / 8,625" },
              tone: "accent",
            },
          ],
          caption: {
            en: "Baseline 2SFCA accessibility of fresh retail spaces across central Guangzhou.",
            zh: "广州中心城区生鲜零售空间 2SFCA 可达性基准格局图。",
          },
          media: {
            src: "/images/projects/fresh-retail-2sfca.png",
            alt: {
              en: "2SFCA accessibility grid map in Guangzhou",
              zh: "广州生鲜零售 2SFCA 可达性网格分布图",
            },
            lightMat: true,
          },
        },
      ],
    },
    {
      id: "ch2-rf-gaps",
      number: "02",
      title: {
        en: "Random Forest Driver Analysis & Supply-Gap Forecasting",
        zh: "随机森林特征驱动因子解析与供给缺口预测",
      },
      subtitle: {
        en: "Pinpointing which urban morphology factors drive store placement and where new nodes should land.",
        zh: "定量拆解 13 项驱动因子的权重排序，预测高潜缺口网格的精准补位需求。",
      },
      sidecarSlides: [
        {
          id: "slide-rf-importance",
          badge: { en: "Random Forest Drivers", zh: "特征重要性排序" },
          heading: {
            en: "Residential Proximity & Network Convenience Dominate Retail Location",
            zh: "商住集聚度与真实路网出行便利度主导线下网点布局",
          },
          narrative: [
            {
              en: "Across 5-fold cross-validation, the Scikit-learn Random Forest model achieved R² = 0.809 (MSE = 69.54, MAE = 5.58). Built-environment density and real-network travel convenience far outweigh transit stop counts alone.",
              zh: "5 折交叉验证显示随机森林模型在验证集取得 R² = 0.809（MSE = 69.54，MAE = 5.58），揭示高密商住客群与真实步行路网便利度对网点分布的强解释力。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "Commercial Residential Density", zh: "商住区混合密度" },
              outcome: { en: "26.97% · #1", zh: "26.97% · 第一因子" },
              tone: "accent",
            },
            {
              prompt: { en: "Residential Density", zh: "居住人口密度" },
              outcome: { en: "25.83% · #2", zh: "25.83% · 第二因子" },
              tone: "accent",
            },
            {
              prompt: { en: "Travel Convenience Index (TCI)", zh: "出行便利度 TCI" },
              outcome: { en: "18.16% · #3", zh: "18.16% · 第三因子" },
              tone: "sky",
            },
            {
              prompt: { en: "Food Service Co-Location", zh: "餐饮设施协同密度" },
              outcome: { en: "16.57% · #4", zh: "16.57% · 第四因子" },
              tone: "sky",
            },
            {
              prompt: { en: "Road Network Density", zh: "路网加权密度" },
              outcome: { en: "7.29% · #5", zh: "7.29% · 第五因子" },
              tone: "neutral",
            },
          ],
          caption: {
            en: "Vector Feature Importance bar chart extracted directly from the ICCREM 2024 publication.",
            zh: "由 ICCREM 2024 论文矢量图直接导出的随机森林 13 维特征贡献度排序。",
          },
          media: {
            src: "/images/projects/fresh-retail-rf.png",
            alt: {
              en: "Random Forest feature importance ranking",
              zh: "随机森林特征重要性排序柱状图",
            },
            lightMat: true,
          },
        },
        {
          id: "slide-supply-gap",
          badge: { en: "Supply–Demand Gap", zh: "空间供给缺口锁定" },
          heading: {
            en: "Pinpointing High-Gap Corridors in Old Core & Dense Haizhu Clusters",
            zh: "锁定一德路、北京路及海珠同福西/鹭江等高优先级补位片区",
          },
          narrative: [
            {
              en: "Removing mountainous and water-dominated cells (>50% natural area), the model converts predicted equilibrium accessibility back into concrete facility demand gaps.",
              zh: "剔除自然山体与水体占比超过 50% 的网格后，将均衡预测值反算为实际供需差值，形成可视化的“供给缺口优先级热力图”。",
            },
            {
              en: "Critical retail deficits cluster in high-density traditional commercial spines (Yide Road, Beijing Road, Zhujiang New Town) and dense residential blocks in Haizhu (Tongfu West, Lujiang).",
              zh: "赤色高缺口板块主要集中在人口高度密集的老城商贸轴（一德路、北京路）、珠江新城核心区以及海珠同福西与鹭江一带。",
            },
          ],
          verdicts: [
            {
              prompt: { en: "Yuexiu Core Gap Hotspots", zh: "越秀重点缺口片区" },
              outcome: { en: "Yide Rd · Beijing Rd", zh: "一德路 · 北京路" },
              tone: "accent",
            },
            {
              prompt: { en: "Haizhu Residential Clusters", zh: "海珠高密缺口片区" },
              outcome: { en: "Tongfu W · Lujiang", zh: "同福西 · 鹭江" },
              tone: "sky",
            },
          ],
          caption: {
            en: "Estimated supply gap map highlighting priority infill grids (red/orange).",
            zh: "随机森林预测生鲜零售供给缺口分布图（红橙色为高优先级补位网格）。",
          },
          media: {
            src: "/images/projects/fresh-retail-cover.png",
            alt: {
              en: "Estimated fresh retail supply gap graph across Guangzhou",
              zh: "广州生鲜零售预测供给缺口空间图",
            },
            lightMat: true,
          },
        },
      ],
      wideFigure: {
        badge: { en: "Full Comparison Matrix", zh: "现状 vs 预测全维度对照" },
        title: {
          en: "Observed Supply & Demand vs. Model-Predicted Equilibrium & Gaps",
          zh: "现状供给/需求、模型预测均衡态及供需缺口六分图对照",
        },
        src: "/images/projects/fresh-retail-suitability.png",
        alt: {
          en: "Six-panel fresh retail suitability and gap comparison",
          zh: "现状需求/供给与随机森林预测供需及缺口六分图对照",
        },
        caption: {
          en: "Side-by-side spatial validation: observed demand (a), observed supply (b), estimated demand (c), estimated supply (d), demand gap (e), and supply gap (f).",
          zh: "六维空间对比：(a)现状需求、(b)现状供给、(c)预测需求、(d)预测供给、(e)需求缺口与(f)供给缺口。",
        },
        lightMat: true,
      },
    },
  ],
  conclusion: {
    number: "03",
    heading: {
      en: "Cross-Domain Generalisation: Public EV Charging Site Selection (Challenge Cup)",
      zh: "方法论迁移：新能源公共充电桩智能选址与分层运营（挑战杯铜奖）",
    },
    media: {
      src: "/images/projects/fresh-retail-cover.png",
      alt: {
        en: "Spatial grid gap modelling applied to urban infrastructure",
        zh: "面向城市公共设施缺口识别的空间机器学习范式",
      },
      caption: {
        en: "Same 2SFCA + Random Forest supply–gap engine generalised from retail to urban EV charging infrastructure.",
        zh: "从社区生鲜零售迁移至新能源公共充电基础设施的同构空间选址框架。",
      },
      lightMat: true,
    },
    takeaways: [
      {
        title: {
          en: "Infrastructure Site Selection Engine",
          zh: "城市公共充电桩选址与需求预测模型",
        },
        body: {
          en: "Transferred the GIS + Python Random Forest pipeline to urban EV charging infrastructure for the 14th Challenge Cup, combining parking-lot density, road-network accessibility, and commercial dwell-time predictors to rank candidate fast-charging grids.",
          zh: "在第十四届“挑战杯”竞赛中，将同一套“多源空间特征 + 2SFCA + 随机森林”模型迁移至公共充电桩领域，结合停车场密度、路网可达性与商圈停留时长预测充电缺口。",
        },
      },
      {
        title: {
          en: "Tiered Pricing & Dynamic Operations Loop",
          zh: "配套分时定价与运营商闭环策略",
        },
        body: {
          en: "Paired spatial site recommendations with peak/off-peak tiered pricing and turnover optimisation rules, translating academic ML predictions into an actionable commercial deployment proposal (Bronze Award).",
          zh: "在选址结果之上进一步结合波峰/波谷时段车位周转率，设计差异化定价与运营建议，使空间机器学习模型落地为完整商业方案（获校级铜奖）。",
        },
      },
      {
        title: {
          en: "Online–Offline Competition Insight",
          zh: "线上即时零售对线下选址的竞争启示",
        },
        body: {
          en: "Identified how instant-delivery hubs reshape traditional walking catchments—pointing toward hybrid feature matrices integrating both courier dispatch radius and offline pedestrian convenience (TCI).",
          zh: "研究同时发现即时零售配送网络正在重塑传统步行生活圈边界，后续可进一步纳入骑手履约半径指标，构建线上线下融合的设施选址体系。",
        },
      },
    ],
  },
  references: [
    "Wu, K. (2024). Research on Layout and Forecast of Fresh Retail Based on Multi-Source Big Data and Machine Learning: A Case Study of Guangzhou. ICCREM 2024.",
    "Data Sources: AMap POI/AOI & Route API (134,849 POIs / 125,908 AOIs), WorldPop 100 m Gridded Population (2024), OpenStreetMap Road Network.",
  ],
};

export default function FreshRetailMlPage() {
  return <StoryMapTemplate content={CONTENT} />;
}
