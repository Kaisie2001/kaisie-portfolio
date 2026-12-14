import type { Metadata } from "next";
import {
  ResearchFlowTemplate,
  type ResearchFlowContent,
} from "@/components/work/ResearchFlowTemplate";

export const metadata: Metadata = {
  title: "Thermal Inequality of the Last Mile",
  description:
    "Heat exposure, social vulnerability, and avoidability on public housing walking routes to MTR stations in Hong Kong.",
};

const CONTENT: ResearchFlowContent = {
  category: {
    en: "Spatial Intelligence · MSc Dissertation (HKU)",
    zh: "空间智能 · 香港大学硕士毕业论文",
  },
  title: {
    en: "Thermal Inequality of the Last Mile",
    zh: "“最后一公里”热不平等：公屋至港铁步行廊道研究",
  },
  subtitle: {
    en: "Route-Level Heat Exposure & Avoidability Analysis across Hong Kong Public Housing Corridors",
    zh: "香港公共屋邨至港铁站步行廊道热暴露与可避性空间诊断",
  },
  summary: {
    en: "In compact, transit-oriented Hong Kong, extreme heat does not end at residential blocks—it accumulates on residents' daily unshaded walks to MTR stations. Combining Landsat 8/9 thermal anomalies, 2021 census vulnerability, 3D pedestrian routing, DFS detour testing, and OLS regression across 1,027 public housing origins, this study identifies unavoidable high-heat corridors and translates diagnosis into targeted urban interventions.",
    zh: "在高密度公交导向的香港，高温风险并不止步于居住区内部，而是叠加在居民每日前往港铁站的“最后一公里”露天步行中。本研究整合 Landsat 8/9 地表热异常、2021 人口普查社会脆弱性、三维步行路网、DFS 绕行检验与 OLS 回归模型，识别不可避高热廊道并提出分级干预策略。",
  },
  tags: [
    "1,027 Public Housing Origins",
    "353 High-SVI Origins",
    "276 MTR Corridors",
    "Python · GEE · QGIS · sDNA · OLS",
  ],
  sections: [
    {
      number: "01",
      title: {
        en: "Research Logic & Analytical Pipeline",
        zh: "研究问题与四步分析框架",
      },
      rows: [
        {
          layout: "visual-left",
          figures: [
            {
              src: "/images/projects/heat-framework.png",
              alt: {
                en: "Four-stage dissertation research framework",
                zh: "论文四阶段研究框架图",
              },
              caption: {
                en: "End-to-end research pipeline linking multi-year LST surfaces, census vulnerability, 3D pedestrian routing, DFS detour search, and built-environment regression.",
                zh: "端到端研究路径：多年地表温度异常 → 社会脆弱性筛选 → 三维路网路径与 DFS 绕行检验 → 建成环境回归诊断。",
              },
            },
          ],
          bullets: [
            {
              lead: {
                en: "Moving from static zones to walking corridors.",
                zh: "从静态街区转向动态步行廊道：",
              },
              body: {
                en: "Conventional urban heat maps evaluate fixed residential polygons, overlooking daily outdoor exposure along exposed pavements, slopes, footbridges, and station forecourts during mandatory transit commutes.",
                zh: "传统热风险评估多停留于静态普查街区，忽略了公屋居民每日暴露在露天人行道、坡道、天桥与站前广场上的通勤“最后一公里”负担。",
              },
            },
            {
              lead: {
                en: "Four connected diagnostic questions.",
                zh: "四层递进的研究逻辑：",
              },
              body: {
                en: "(1) Map persistent summer thermal anomalies, (2) isolate High-SVI public housing origins & shortest MTR routes, (3) measure route-level exposure & test cooler detour agency via DFS, and (4) model built-environment drivers.",
                zh: "依次回答四个核心问题：(1) 建构长期夏季热异常底图；(2) 提取高脆弱公屋起点与最短港铁路径；(3) 测算路径暴露并用 DFS 检验绕行可避性；(4) 量化建成环境驱动因子。",
              },
            },
          ],
        },
      ],
    },
    {
      number: "02",
      title: {
        en: "Thermal Surface, Vulnerability & Last-Mile Routes",
        zh: "热暴露底图、脆弱起点与步行路径生成",
      },
      rows: [
        {
          layout: "visual-right",
          figures: [
            {
              src: "/images/projects/heat-surface.png",
              alt: {
                en: "Hong Kong long-term summer LST anomaly surface from Landsat 8/9",
                zh: "基于 Landsat 8/9 的香港长期夏季地表热异常分布图",
              },
              caption: {
                en: "Multi-year daytime summer thermal surface (2021–2025, Landsat 8/9) eliminating single-date cloud or weather bias.",
                zh: "2021–2025 年夏季白天地表热异常表面（Landsat 8/9），消除单日天气与云层偶然性。",
              },
            },
          ],
          bullets: [
            {
              lead: {
                en: "Continuous 5-summer baseline (2021–2025).",
                zh: "五年夏季连续热环境基准：",
              },
              body: {
                en: "Using Google Earth Engine across Landsat 8/9 imagery, scene-normalized Land Surface Temperature (LST) anomalies capture persistent hotspots along hardscaped transport corridors rather than one-off heatwave snapshots.",
                zh: "利用 Google Earth Engine 合成多期 Landsat 8/9 影像并做场景标准化热异常计算，稳定刻画硬质道路与交通枢纽周边的长期高温热点。",
              },
            },
            {
              lead: {
                en: "25 m route-buffer heat extraction.",
                zh: "25 米步行廊道热指标提取：",
              },
              body: {
                en: "Each 3D walking corridor is evaluated inside a 25 m buffer using four metrics: mean LST anomaly, P90 extreme heat anomaly, hot-anomaly share, and valid observation count.",
                zh: "沿三维步行路网提取每条路径 25 米缓冲区内的均值热异常、P90 极端热异常、热点占比与有效观测次数。",
              },
            },
          ],
        },
        {
          layout: "visual-left",
          figures: [
            {
              src: "/images/projects/heat-svi.png",
              alt: {
                en: "Public housing origins stratified by STPUG Social Vulnerability Index",
                zh: "按 STPUG 社会脆弱性分层的香港公共屋邨起点空间分布",
              },
              caption: {
                en: "Screening 1,027 public housing origins by 2021 Census Social Vulnerability Index (SVI), isolating 353 High-SVI origins.",
                zh: "基于 2021 年人口普查 STPUG 尺度社会脆弱性指数，从全港 1,027 个公屋起点中筛出 353 个高脆弱性起点。",
              },
            },
          ],
          bullets: [
            {
              lead: {
                en: "Isolating the socially vulnerable third.",
                zh: "锁定社会脆弱群体居住起点：",
              },
              body: {
                en: "Scoring 2021 Census STPUG indicators identifies 353 High-SVI public housing origins (34.37% of 1,027 estates) across older high-density urban blocks and peripheral new towns.",
                zh: "构建 STPUG 尺度等权社会脆弱性指数，在全港 1,027 个公屋建筑起点中识别出 353 个 High-SVI 起点（占 34.37%）。",
              },
            },
          ],
        },
        {
          layout: "visual-right",
          figures: [
            {
              src: "/images/projects/heat-routes.jpg",
              alt: {
                en: "Network-based shortest routes from High-SVI public housing origins to nearest MTR entrance",
                zh: "高脆弱公屋起点至最近港铁出入口的三维步行最短路径分布图",
              },
              caption: {
                en: "276 valid shortest pedestrian routes linking High-SVI origins to nearest MTR entrances within a 5 km network search radius.",
                zh: "在 5 km 路网搜索阈值内生成 276 条从高脆弱公屋通往最近港铁出入口的有效步行路径。",
              },
            },
            {
              src: "/images/projects/heat-distance.png",
              alt: {
                en: "Network distance histogram from High-SVI origins to nearest MTR entrance",
                zh: "高脆弱公屋至最近港铁站路网步行距离分布直方图",
              },
              caption: {
                en: "Walking distance to nearest MTR entrance clusters around a compact 606 m median.",
                zh: "高脆弱公屋至最近港铁站出入口的路网步行距离分布，中位数仅 606 米。",
              },
            },
          ],
          bullets: [
            {
              lead: {
                en: "276 valid corridors with a 606 m median walk.",
                zh: "276 条有效路径，步行距离中位数仅 606 m：",
              },
              body: {
                en: "Physical transit proximity appears convenient—yet short 300–700 m corridors still record intense heat stress when paths traverse unshaded concrete plazas or exposed arterial crossings.",
                zh: "从距离上看，绝大多数屋邨的轨道可达性很便利；但大量 300–700 米短途路径因途经无遮阴硬质广场或主干道，仍暴露于严重高温之下。",
              },
            },
          ],
        },
      ],
    },
    {
      number: "03",
      title: {
        en: "Route Exposure, DFS Avoidability & Local Zoom",
        zh: "路径暴露特征、DFS 可避性与局部实证",
      },
      rows: [
        {
          layout: "visual-left",
          figures: [
            {
              src: "/images/projects/heat-exposure.jpg",
              alt: {
                en: "Route-level thermal exposure map across High-SVI public housing origins",
                zh: "高脆弱公屋路径级地表热异常暴露分布图",
              },
              caption: {
                en: "Route-level mean LST anomaly (-2.0 °C to +2.0 °C) showing localized high-heat clusters in older urban Kowloon districts.",
                zh: "路径级均值热异常空间分布（-2.0 °C 至 +2.0 °C），高暴露高度集中于九龙旧区局部走廊。",
              },
            },
            {
              src: "/images/projects/heat-histograms.png",
              alt: {
                en: "Route-level distributions of mean LST anomaly, P90 LST anomaly, hot anomaly share, and valid observation counts",
                zh: "路径级均值热异常、P90 热异常、热点占比与有效观测次数四图分布",
              },
              caption: {
                en: "Full distribution across 276 corridors highlights an upper tail of 77 High / Very High exposure routes (P90 anomaly up to >3.13 °C).",
                zh: "276 条廊道四指标分布：右侧极端尾部识别出 77 条高/极高暴露路径（P90 异常可达 3.13 °C 以上）。",
              },
            },
          ],
          bullets: [
            {
              lead: {
                en: "77 priority routes (27.9%) carry concentrated heat burden.",
                zh: "27.9%（77 条）高热路径承载主要通勤热负担：",
              },
              body: {
                en: "Rather than affecting every High-SVI estate evenly, 45 High and 32 Very High exposure corridors drive localized commuting inequality—concentrated around Kowloon City, Sham Shui Po, Wong Tai Sin, and Kwun Tong.",
                zh: "双重通勤负担呈明显“廊道特定性”：45 条高暴露与 32 条极高暴露路径集中在九龙城、深水埗、黄大仙与观塘等旧区特定走廊。",
              },
            },
          ],
        },
        {
          layout: "visual-right",
          figures: [
            {
              src: "/images/projects/heat-dfs.jpg",
              alt: {
                en: "Territory-wide DFS alternative routes for high-heat High-SVI corridors",
                zh: "全港高热高脆弱路径的 DFS 可行替代路线空间分布图",
              },
              caption: {
                en: "DFS detour search within 1.3× shortest-route length reveals very few cooler feasible alternatives (blue) across Hong Kong.",
                zh: "在 1.3 倍最短路径长度约束下搜索可行替代路线，全港仅零星走廊存在较凉绕行（蓝色）。",
              },
            },
            {
              src: "/images/projects/heat-zoom-81.jpg",
              alt: {
                en: "Local zoom of Area 81 comparing 13 baseline high-heat routes and coolest feasible alternatives",
                zh: "高热路径最集中片区（Area 81）局部放大：13 条基准高热路径与最凉替代路线对比",
              },
              caption: {
                en: "Local Zoom (Area 81 · 13 baseline high-heat routes): red baseline paths vs. blue dashed coolest alternatives on the fine-grained pedestrian network.",
                zh: "局部放大（Area 81 · 含 13 条高热基准路径）：细粒度步行路网上红色高热基准线与蓝色虚线最凉绕行方案的对比。",
              },
            },
          ],
          bullets: [
            {
              lead: {
                en: "Only 26 of 77 high-heat routes have cooler alternatives.",
                zh: "77 条高热路径中，仅 26 条能靠改道降温：",
              },
              body: {
                en: "Within a 1.3× detour cap, 70 corridors have alternative street paths, yet only 26 are actually cooler (+132 m median detour for -0.182 °C reduction). On 44 corridors, nearby detours are just as hot—leaving commuters no thermal escape.",
                zh: "DFS 绕行检验显示，70 条虽有物理替代路网，但仅 26 条（33.8%）更凉爽（中位多走 132 m 换取 0.182 °C 降温）；其余 44 条周边路径同样炎热，居民无法通过个人改道规避。",
              },
            },
          ],
        },
      ],
    },
    {
      number: "04",
      title: {
        en: "Built-Environment Diagnosis (OLS Regression)",
        zh: "建成环境成因诊断（OLS 空间回归模型）",
      },
      rows: [
        {
          layout: "visual-left",
          olsModel: {
            title: {
              en: "Final OLS Model · Route P90 LST Anomaly",
              zh: "最终 OLS 模型 · 路径 P90 热异常回归结果",
            },
            stats: [
              { label: { en: "Obs.", zh: "样本量" }, value: "268" },
              { label: { en: "Adj. R²", zh: "调整后 R²" }, value: "0.550" },
              { label: { en: "AIC", zh: "AIC" }, value: "536.4" },
            ],
            rows: [
              {
                dimension: { en: "Urban morphology", zh: "城市形态" },
                indicator: {
                  en: "Mean building height, 100 m",
                  zh: "100m 缓冲区平均建筑高度",
                },
                coef: -0.636,
                sig: "***",
              },
              {
                dimension: { en: "Exposure opportunity", zh: "暴露机会" },
                indicator: {
                  en: "Log network distance",
                  zh: "对数步行路网距离",
                },
                coef: -0.324,
                sig: "***",
              },
              {
                dimension: { en: "Green / blue cooling", zh: "蓝绿降温" },
                indicator: {
                  en: "Log tree density, 100 m",
                  zh: "100m 缓冲区对数行道树密度",
                },
                coef: 0.248,
                sig: "***",
              },
              {
                dimension: { en: "Urban morphology", zh: "城市形态" },
                indicator: {
                  en: "Building coverage ratio, 100 m",
                  zh: "100m 缓冲区建筑密度",
                },
                coef: 0.17,
                sig: "*",
              },
              {
                dimension: { en: "Green / blue cooling", zh: "蓝绿降温" },
                indicator: {
                  en: "Log distance to water",
                  zh: "对数距水体距离",
                },
                coef: 0.168,
                sig: "**",
              },
              {
                dimension: { en: "Network configuration", zh: "路网句法" },
                indicator: {
                  en: "sDNA connectivity R800",
                  zh: "sDNA 连接度 (R800)",
                },
                coef: 0.157,
                sig: "**",
              },
              {
                dimension: { en: "Network configuration", zh: "路网句法" },
                indicator: {
                  en: "sDNA integration R800",
                  zh: "sDNA 整合度 (R800)",
                },
                coef: -0.162,
              },
              {
                dimension: { en: "Network configuration", zh: "路网句法" },
                indicator: {
                  en: "Log sDNA choice R800",
                  zh: "对数 sDNA 选择度 (R800)",
                },
                coef: 0.093,
              },
              {
                dimension: { en: "Sheltered environment", zh: "遮阴步行" },
                indicator: {
                  en: "Mean gradient",
                  zh: "路径平均坡度",
                },
                coef: 0.077,
              },
              {
                dimension: { en: "Exposure opportunity", zh: "暴露机会" },
                indicator: {
                  en: "Detour ratio",
                  zh: "路网绕行系数",
                },
                coef: -0.033,
              },
              {
                dimension: { en: "Sheltered environment", zh: "遮阴步行" },
                indicator: {
                  en: "Covered path ratio",
                  zh: "有盖行人通道比例",
                },
                coef: 0.013,
              },
            ],
            note: {
              en: "Standardised OLS coefficients with robust SEs (sDNA R800 output). * p < 0.05, ** p < 0.01, *** p < 0.001.",
              zh: "采用稳健标准误并标准化所有自变量（基于 sDNA R800 输出）。* p < 0.05, ** p < 0.01, *** p < 0.001。",
            },
          },
          bullets: [
            {
              lead: {
                en: "Urban form & canyon shading dominate extreme heat.",
                zh: "街谷遮阴形态与水体距离显著决定极端高温：",
              },
              body: {
                en: "Across 268 diagnosed corridors (Adj. R² = 0.550), taller surrounding buildings (-0.636***) strongly buffer peak surface heat via street-canyon shade, whereas dense ground coverage (+0.170*), distance away from water (+0.168**), and high sDNA street connectivity (+0.157**) amplify corridor heat.",
                zh: "回归模型（N = 268，Adj. R² = 0.550）显示：较高的建筑群平均高度（-0.636***）通过街道峡谷阴影显著压低峰值热异常；而高建筑覆盖率（+0.170*）、远离水体（+0.168**）及高 sDNA 路网连接度干道（+0.157**）则显著加剧路径暴晒。",
              },
            },
            {
              lead: {
                en: "Short routes near transit nodes are often hottest.",
                zh: "紧邻车站的短途廊道反而更需要实体降温：",
              },
              body: {
                en: "Log distance shows a negative association (-0.324***), reinforcing why traditional proximity metrics miss thermal inequality: compact corridors directly outside dense station hubs need shade canopies and cool materials, not shorter distances.",
                zh: "步行距离系数呈负相关（-0.324***），印证了常规交通可达性指标的盲区——最靠近密集群体与交通站点的短距离通勤走廊，往往才是热压力最集中、最需连续遮阳棚与降温铺装改造的优先节点。",
              },
            },
          ],
        },
      ],
    },
  ],
  finalOutcome: {
    title: {
      en: "Final Outcome",
      zh: "研究结论与分级廊道策略",
    },
    matrixTitle: {
      en: "Last-Mile Heat Adaptation Typology",
      zh: "“最后一公里”热适应四类廊道矩阵",
    },
    matrixSubtitle: {
      en: "276 High-SVI MTR Routes Classified by Exposure × Avoidability",
      zh: "基于“暴露等级 × 绕行可避性”划分 276 条高脆弱港铁廊道",
    },
    typology: [
      {
        type: "TYPE 01",
        name: {
          en: "Maintain Cooler Baselines",
          zh: "现状较凉 · 保护维持型",
        },
        share: {
          en: "199 routes (72.1%)",
          zh: "199 条路径 (72.1%)",
        },
        condition: {
          en: "High-SVI origins with Moderate/Low route-level exposure.",
          zh: "起点社会脆弱性高，但既有步行廊道热暴露属中/低等级。",
        },
        action: {
          en: "Preserve existing canopy, podium shade, and water proximity during infill.",
          zh: "在城市更新与加密开发过程中保留现有树荫、连廊及滨水降温优势。",
        },
        priority: "base",
      },
      {
        type: "TYPE 02",
        name: {
          en: "Heat-Sensitive Wayfinding",
          zh: "具备较凉绕行 · 智慧引导型",
        },
        share: {
          en: "26 routes (9.4%)",
          zh: "26 条路径 (9.4%)",
        },
        condition: {
          en: "High/Very High exposure with cooler feasible detours (≤1.3× length).",
          zh: "高/极高暴露，且 1.3 倍距离内存在更凉爽替代路线（中位 +132 m / -0.182 °C）。",
        },
        action: {
          en: "Deploy low-cost shade signage, digital cool-route navigation, and estate maps.",
          zh: "优先实施低成本遮阴导视、热敏感导航推荐及屋邨凉爽通勤地图。",
        },
        priority: "medium",
      },
      {
        type: "TYPE 03",
        name: {
          en: "Structural Cooling Retrofit",
          zh: "无更凉替代 · 实体改造优先",
        },
        share: {
          en: "44 routes (15.9%)",
          zh: "44 条路径 (15.9%)",
        },
        condition: {
          en: "Alternative paths exist geographically, but all nearby streets are equally hot.",
          zh: "存在物理替代路线，但周边所有路段热暴露同样偏高，改道无效。",
        },
        action: {
          en: "Prioritize continuous shade canopies, covered walkways, cool paving & rest nodes.",
          zh: "作为最高优先实体改造廊道，增设连续遮阳棚、有盖行人通道、降温铺装与休憩点。",
        },
        priority: "high",
      },
      {
        type: "TYPE 04",
        name: {
          en: "Connectivity + Direct Cooling",
          zh: "路网受限 · 贯通与降温并重",
        },
        share: {
          en: "7 routes (2.5%)",
          zh: "7 条路径 (2.5%)",
        },
        condition: {
          en: "High exposure with zero viable detour routes inside the detour threshold.",
          zh: "热暴露高且缺乏任何可行绕行路线，步行选择自由度严重受限。",
        },
        action: {
          en: "Open estate shortcut exits, add shaded crossings, or upgrade primary path cooling.",
          zh: "打开屋邨捷径出口、优化过街连廊并同步对唯一主路径实施强遮阴改造。",
        },
        priority: "high",
      },
    ],
    bullets: [
      {
        lead: {
          en: "From city-wide heat hotspots to equity-driven corridors.",
          zh: "将降温规划从“面状热点”精准聚焦至“通勤廊道”：",
        },
        body: {
          en: "Cross-referencing exposure and avoidability across all 276 routes proves 51 structural corridors (44 uncoolable + 7 network-locked) cannot rely on resident route choice and demand direct physical shading investment, while 26 corridors unlock immediate relief via wayfinding.",
          zh: "研究证实高脆弱公屋的日常热不平等高度集中于局部廊道：其中 26 条可通过智慧遮阴导视低成本减负，而缺乏更凉替代路径的 51 条结构性高热廊道必须依靠实体遮阴与微气候改造。",
        },
      },
      {
        lead: {
          en: "Transferable spatial analytics metric for transit cities.",
          zh: "可复制至高密度公交城市的公平可达性评估范式：",
        },
        body: {
          en: "Combining open satellite LST, census vulnerability, network routing, and spatial regression expands transit accessibility beyond mere distance to measure whether vulnerable commuters can reach stations safely in extreme summer heat.",
          zh: "该空间分析框架可迁移至各类高密度公交城市，将轨道交通可达性评价从单一的“步行距离”拓展至“脆弱人群在极端高温下能否安全、可避热地抵达车站”。",
        },
      },
    ],
  },
  nextHref: "/work/local-life-planning-agent",
  nextLabel: {
    en: "Next · Local-Life Multi-Agent Engine",
    zh: "下一作品 · 本地生活多智能体规划引擎",
  },
};

export default function HeatAwareRouteExperiencePage() {
  return <ResearchFlowTemplate content={CONTENT} />;
}
