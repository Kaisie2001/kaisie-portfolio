import type { Metadata } from "next";
import { StoryMapTemplate, type StoryMapContent } from "@/components/work/StoryMapTemplate";

export const metadata: Metadata = {
  title: "HK Rental Location Premium vs. Income Spatial Mismatch — StoryMap Presentation",
  description:
    "Independent Hong Kong rental location overprice vs. household income spatial mismatch study combining Gradient Boosting (R² = 0.818), MGWR (R² = 0.9103), and Bivariate Moran's I across 500 m LOOCV grids.",
};

const CONTENT: StoryMapContent = {
  number: "06",
  year: "2025–2026",
  domain: {
    en: "HKU MSc Independent Spatial Analytics · StoryMap",
    zh: "香港大学独立空间计量研究 · StoryMap 汇报",
  },
  title: {
    en: "HK Rental Location Premium vs. Income Spatial Mismatch",
    zh: "香港租金区位溢价与居民收入空间错配建模",
  },
  subtitle: {
    en: "End-to-end solo spatial pipeline isolating pure external location rent premiums with Gradient Boosting (R² = 0.818), then explaining multiscale drivers and 31.29% affordability mismatch hotspots via MGWR and Bivariate Moran's I.",
    zh: "独立完成全流程定量建模：用 Gradient Boosting（R² = 0.818）剥离房屋物理基准价值以提取纯外部区位溢价，再结合 MGWR 多尺度回归（R² = 0.9103）与双变量 Moran's I 精准识别 31.29% 住房负担错配热点。",
  },
  role: {
    en: "Independent Researcher & Spatial Modeller (Solo Study · MDUM1010)",
    zh: "独立研究者与空间建模师（个人独立完成 · MDUM1010）",
  },
  methods: "Gradient Boosting · MGWR · Bivariate Moran's I · 500 m LOOCV Grids · KDE · 12 Spatial Covariates",
  outcome: {
    en: "Gradient Boosting R² = 0.818 · MGWR R² = 0.9103 · 31.29% HL Mismatch Hotspots",
    zh: "Gradient Boosting R² = 0.818 · MGWR R² = 0.9103 · 31.29% HL 高负担错配网格",
  },
  coverMedia: {
    src: "/images/projects/hkgba-mismatch.png",
    alt: {
      en: "Hong Kong 500 m Overprice-Income Spatial Mismatch map highlighting HL affordability hotspots",
      zh: "香港 500m 网格租金区位溢价与收入错配双变量空间分布图",
    },
    lightMat: true,
    fit: "contain",
  },
  executiveSummary: {
    heading: {
      en: "Separating Intrinsic Housing Value from Location-Driven Affordability Stress in Hong Kong",
      zh: "剥离房屋物理属性，诊断香港外部“区位溢价”与居民支付能力错配",
    },
    paragraphs: [
      {
        en: "Headline residential rents conflate physical unit quality (floor area, building age, orientation) with external spatial capital (transit hubs, elite school nets, retail and office CBDs). Measuring true spatial inequity requires stripping out dwelling attributes first.",
        zh: "表观住宅租金同时杂糅了房屋自身物理条件（面积、楼龄、楼层、朝向）与外部“空间资本”（轨道站点、名校网、商业与办公核心区）。若要精准度量居住空间不平等，必须先把物理基准价值剥离出来。",
      },
      {
        en: "Using 1,778 cleaned Centaline Property listings and 1,015,000 cleaned Foursquare POIs mapped to 500 m LOOCV grids, this solo study benchmarks five ML estimators to isolate pure external location Overprice, models its bimodal local/global determinants via MGWR (R² = 0.9103), and pinpoints High-Overprice / Low-Income mismatch clusters across Hong Kong.",
        zh: "本研究基于 1,778 套清洗后中原地产挂牌房源与 101.5 万条 Foursquare POI 落地至 500m LOOCV 网格：先横评 5 类机器学习算法提取纯区位溢价 Overprice，再由 MGWR 揭示双极尺度机制（R² 跃升至 0.9103），最终通过双变量 Moran's I 定位高溢价—低收入空间极化热点。",
      },
    ],
    stats: [
      {
        value: "0.9103",
        label: { en: "MGWR Fit (vs. 0.1233 OLS)", zh: "MGWR 解释度（OLS 仅 0.1233）" },
      },
      {
        value: "31.29%",
        label: { en: "High-Premium / Low-Income Grids", zh: "高溢价—低收入（HL）错配网格" },
      },
      {
        value: "0.818",
        label: { en: "Gradient Boosting R² (1.015M POIs)", zh: "梯度提升基准预测 R²" },
      },
    ],
    sideMedia: {
      src: "/images/projects/hkgba-overprice.png",
      alt: {
        en: "Pure location overprice ($/sqft) surface across 500 m Hong Kong grids",
        zh: "500m 网格纯区位溢价（$/sqft）空间分布图",
      },
      caption: {
        en: "Pure location Overprice ($/sqft) remaining after subtracting Gradient Boosting physical benchmark rent from observed market listings.",
        zh: "扣除 Gradient Boosting 物理基准租金后，由外部城市区位与公共资源赋权产生的纯区位溢价表面（$/sqft）。",
      },
      lightMat: true,
    },
  },
  chapters: [
    {
      id: "ch1-benchmark-overprice",
      number: "01",
      title: {
        en: "Isolating Location Overprice & Benchmarking Against Household Income",
        zh: "阶段一：机器学习剥离物理基准租金与“空间资本—收入”双核对照",
      },
      subtitle: {
        en: "Cleaning 9,696 Centaline listings down to 1,778 complete records across LOOCV 500 m grids and testing 12 POI-derived spatial capital metrics.",
        zh: "将 9,696 条原始房源清洗为 1,778 条全属性样本映射至 500m LOOCV 渔网单元，并叠加 12 项 POI 空间资本特征对照收入格局。",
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
      ],
      wideFigure: {
        badge: { en: "Benchmark Validation", zh: "模型残差散点检验" },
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
          en: "Residuals center symmetrically around zero (mean error $0.25/sqft, SD $4.74/sqft), confirming reliable physical benchmark decomposition.",
          zh: "残差围绕零均值对称收敛（平均误差 $0.25/sqft，标准差 $4.74/sqft），验证物理基准拆分稳健可靠。",
        },
        lightMat: true,
      },
    },
    {
      id: "ch2-mgwr-bivariate-mismatch",
      number: "02",
      title: {
        en: "Multiscale MGWR Regimes & Bivariate Mismatch Hotspots",
        zh: "阶段二：MGWR 多尺度回归与溢价—收入双变量错配诊断",
      },
      subtitle: {
        en: "Jumping from OLS (R² = 0.1233) to MGWR (R² = 0.9103) and dragging an interactive swipe lens across 31.29% HL affordability stress zones.",
        zh: "多尺度拟合度从全局 OLS（0.1233）跃升至 MGWR（0.9103），并通过卷帘对照直接定位全港 31.29% 高溢价—低收入（HL）极化网格。",
      },
      sidecarSlides: [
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
    },
  ],
  conclusion: {
    number: "03",
    heading: {
      en: "Targeted Housing Subsidy & TOD Policy Implications",
      zh: "面向精准住房补贴与 TOD 抗涨租调控的政策启示",
    },
    takeaways: [
      {
        title: {
          en: "Target Subsidies & Public Housing Directly at the 31.29% HL Stress Grids",
          zh: "打破全港“撒胡椒面”均摊思路：将补贴与公屋精准投放至 31.29% HL 错配带",
        },
        body: {
          en: "Uniform citywide rent allowances under-serve localized hotspots while subsidizing affluent HH districts. Prioritizing the 31.29% High-Overprice / Low-Income grids across Tuen Ma Line corridors and regenerating inner Kowloon yields far higher affordability relief per dollar.",
          zh: "研究证明全港均摊式租务补贴难以缓解局部高溢价压力；公共房屋供应与现金租补应优先瞄准屯马线沿线及九龙旧区等 31.29% HL 错配热点，显著提升财政投放边际效用。",
        },
      },
      {
        title: {
          en: "Monitor Transit-Driven Speculation at Emerging New-Town TOD Nodes",
          zh: "在新兴新市镇 TOD 节点同步嵌入“防投机涨租”监测预警",
        },
        body: {
          en: "Elevated location overprice along northwestern Tuen Mun–Yuen Long rail corridors confirms that transit upgrades rapidly capitalize into market rents even where baseline household incomes lag—requiring paired inclusionary zoning alongside rail investment.",
          zh: "屯门—元朗轨道沿线呈现明显的高溢价与低收入倒挂，说明新市镇轨交改善会迅速资本化为房租上涨；规划投建轨道基建时需同步配置包容性住房与租务稳控机制。",
        },
      },
      {
        title: {
          en: "Match Policy Scale to Bimodal Spatial Drivers (Bandwidth 30 vs. 739)",
          zh: "依据双极空间作用尺度（30 邻域 vs. 739 全局）分级制定城市调控政策",
        },
        body: {
          en: "Because CBD proximity (bandwidth 30) and specialty facility externalities operate hyper-locally while school-net and income effects span territory-wide (bandwidth 739), micro-scale commercial revitalization and hospital buffer design belong at district level rather than blunt macro rules.",
          zh: "MGWR 证实商业 CBD 可达性与专科医疗邻避属于高度局部效应（30 邻域），而收入与校网呈全港全局尺度（739 邻域）；因此商业配套微更新与邻避缓冲治理必须下沉至社区/分区尺度精准施策。",
        },
      },
    ],
  },
  references: [
    "HKU MDUM1010 Independent Quantitative Study (2025–2026): Spatial Mismatch Between Rental Premiums and Resident Income in Hong Kong (Gradient Boosting + MGWR + Bivariate Moran's I across 500 m LOOCV grids).",
  ],
};

export default function HkGbaSpatialAnalyticsPage() {
  return <StoryMapTemplate content={CONTENT} />;
}
