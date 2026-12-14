import type { Metadata } from "next";
import {
  StoryMapTemplate,
  type StoryMapContent,
} from "@/components/work/StoryMapTemplate";

export const metadata: Metadata = {
  title:
    "Urban Renewal, Intergenerational Community & Water-Science Graduation Design — StoryMap",
  description:
    "Design collection structured into three dedicated tracks: Guangzhou West Station Railway Renewal (Urban Design), Tianhe Intergenerational Community (Residential Architecture), and 2025 Graduation Project combining SWMM hydrological modelling with Baiyun Hub urban renewal.",
};

const CONTENT: StoryMapContent = {
  number: "07",
  year: "2023–2025",
  domain: {
    en: "Urban Design · Residential Architecture · Water-Science Renewal",
    zh: "城市更新 · 住区建筑 · 水科学毕设精选",
  },
  title: {
    en: "Railway Renewal, Intergenerational Community & Water-Resilient Urban Design",
    zh: "广州西站铁路更新、代际社区与融合水科学毕设",
  },
  subtitle: {
    en: "Three physical design studios organized by scale: corridor-scale brownfield rail regeneration, car-free intergenerational community architecture, and 2025 BEng graduation project coupling SWMM stormwater modelling with 5.01 km² Baiyun Hub urban renewal.",
    zh: "按空间尺度拆分为三大独立板块：广州西站废弃铁路“明暗折叠”更新、天河代际未来社区设计，以及 2025 届毕业设计——以 SWMM 雨洪模型耦合广州白云站片区 5.01 km² 城市更新设计。",
  },
  role: {
    en: "Lead Designer & Hydrological Modelling Author · SCUT BEng",
    zh: "主创设计师 & SWMM 水文建模负责人 · 华南理工大学",
  },
  methods:
    "SWMM Hydrological Modelling · ArcGIS · Rhino · AutoCAD · Modular Light-Steel",
  outcome: {
    en: "Three Complete Design Studios Spanning Corridor, Community & Watershed Scales",
    zh: "覆盖廊道更新、立体住区及 5.01 km² 枢纽流域水安全更新的完整本科设计体系",
  },
  coverMedia: {
    src: "/images/projects/urban-community.png",
    alt: {
      en: "Sectional perspective cutaway axonometric of Tianhe intergenerational residential community",
      zh: "天河代际未来社区地下双层交通与立体退台剖轴测表现图",
    },
    lightMat: true,
    fit: "contain",
  },
  actions: [
    {
      label: { en: "Download Full Design Portfolio PDF", zh: "下载本科设计作品集 PDF" },
      href: "/docs/undergrad-urban-design-portfolio.pdf",
      external: true,
      primary: true,
    },
  ],
  executiveSummary: {
    heading: {
      en: "Three Design Projects Divided by Scale",
      zh: "按空间尺度拆分为三大独立设计板块",
    },
    paragraphs: [
      {
        en: "Select any design track below to inspect its site diagnosis, technical modelling, and architectural drawings independently.",
        zh: "点击下方对应板块即可单独浏览每套方案的场地调研、技术模拟与全套总平图纸。",
      },
      {
        en: "Track 01 transforms Guangzhou West Station's severed rail corridor into 24 connected public nodes; Track 02 designs a car-free intergenerational housing community in Tianhe; Track 03 pairs SWMM P=50/100-year hydrological simulations with a 5.01 km² urban renewal masterplan around Guangzhou Baiyun Station.",
        zh: "板块 01 为广州西站废弃铁路“明暗折叠”更新；板块 02 为天河高校圈立体分流与模块化代际住区；板块 03 为 2025 本科毕业设计——融合 SWMM 水文模拟建模与广州白云站片区 5.01 km² 城市更新。",
      },
    ],
    stats: [
      {
        value: "24 Nodes",
        label: { en: "Track 01 · Railway Masterplan Anchors", zh: "板块 01 · 广州西站 24 个更新节点" },
      },
      {
        value: "21.7–65.3 m²",
        label: { en: "Track 02 · Galvanized-Steel Units", zh: "板块 02 · 轻钢模块化共居户型" },
      },
      {
        value: "5.01 km² / SWMM",
        label: { en: "Track 03 · Baiyun Hub P50/P100 Runoff", zh: "板块 03 · 白云站水文耦合规划" },
      },
    ],
  },
  chapters: [],
  sectors: [
    {
      id: "sector-urban-design",
      badge: { en: "Track 01 · Urban Design", zh: "板块 01 · 城市更新设计" },
      label: {
        en: "Guangzhou West Station Railway Renewal",
        zh: "广州西站废弃铁路“明暗折叠”城市更新",
      },
      meta: { en: "Corridor Scale", zh: "片区走廊尺度" },
      summary: {
        en: "Site memory (1907–2002), 7-section GIS potential scoring, Dark/Light Folds framework, 24-node masterplan & 3 zone strategies.",
        zh: "1907–2002 工业记忆梳理、7 区段潜力评价模型、明暗折叠策略与三大片区节点更新。",
      },
      chapters: [
        {
          id: "ch1-urban-diagnosis",
          number: "01.1",
          title: {
            en: "Site Memory & Multi-Criteria Development Potential Model",
            zh: "场地记忆图谱与七区段更新潜力评价模型",
          },
          subtitle: {
            en: "Quantifying cultural tourism, slow transportation, and public revitalization potential along Xicun industrial heritage.",
            zh: "串联西村 1907–2002 年间九大近现代工业遗产点，并构建三维指标体系评估各铁道区段更新优先级。",
          },
          sidecarSlides: [
            {
              id: "u-potential",
              badge: { en: "Site & GIS Evaluation", zh: "历史图谱与潜力评价" },
              heading: {
                en: "9 Industrial Heritage Anchors & 7 Corridor Segments",
                zh: "九大历史工业坐标 × 7 个铁道区段定量评分",
              },
              narrative: [
                {
                  en: "Tracing the evolution from Guangzhou West Station (1907), Xicun Waterworks (1908), and Guangzhou Cement Plant (1928) to the Guangmao freight corridor reveals how active tracks once anchored South China's industrial belt before isolating surrounding residential blocks.",
                  zh: "从 1907 年广州西站、1908 年西村水厂到 1928 年水泥厂与煤场油库，历史铁道曾支撑华南工业动脉，却在产业外迁后沦为割裂街区的消极灰空间。",
                },
                {
                  en: "An AHP weighted evaluation model scores Sections I–VII across Cultural Tourism, Transportation, and Public potential (e.g., Section IV = 86% cultural tourism weight; Section VII = 57%).",
                  zh: "构建文旅（Cultural）、交通慢行（Transportation）、公共服务（Public）三维指标（C-1 至 L-3），量化识别 I–VII 区段的主导激活方向（如 IV 段文旅潜力达 86%）。",
                },
              ],
              verdicts: [
                {
                  prompt: { en: "Section IV Dominant Axis", zh: "IV 号核心段潜力主导" },
                  outcome: { en: "86% Cultural Tourism", zh: "86% 文旅与遗产叙事" },
                  tone: "sky",
                },
                {
                  prompt: { en: "Heritage Timeline", zh: "工业遗产时间轴" },
                  outcome: { en: "1907 – 2002 (9 Sites)", zh: "1907 – 2002 年 9 大锚点" },
                  tone: "neutral",
                },
              ],
              caption: {
                en: "Historical site memory timeline paired with Section I–VII development potential matrix.",
                zh: "西村工业历史时间轴与废弃铁路沿线 I–VII 区段多因子潜力评价模型。",
              },
              media: {
                src: "/images/projects/urban-potential.png",
                alt: {
                  en: "Guangzhou West Station site memory timeline and railway potential assessment model",
                  zh: "广州西站场地记忆分布与铁路更新潜力评估模型图",
                },
                lightMat: true,
              },
            },
            {
              id: "u-folds",
              badge: { en: "Core Theory", zh: "核心理念" },
              heading: {
                en: "Conversation of Two Sides of the Folds (Dark ↔ Light)",
                zh: "“明暗折叠”双向转译：修复街区断裂带",
              },
              narrative: [
                {
                  en: "Instead of erasing worn industrial fabric, the design frames spatial decline as the 'Dark Side' of urban folds (Old Architecture, Space Separation, Low-End Industry, Fading Culture) paired directly with four generative 'Light Side' actions.",
                  zh: "不再采用大拆大建覆盖历史肌理，而是将建筑破败、铁道阻隔、低效市场与文化断层定义为城市折叠的“暗面”，建立四组一一对应的“明面”转化路径。",
                },
                {
                  en: "Each fold pairs architectural surface restoration & creative program replacement, acoustic barriers & over-track footbridges, market-to-IP industrial upgrading, and civic memory trails.",
                  zh: "包含：立面修缮与功能置换、隔音屏障与跨铁步行天桥、批发市场向创意文商综合体升级，以及串联内外绿公园的文化记忆叙事线。",
                },
              ],
              verdicts: [
                {
                  prompt: { en: "Spatial Connectivity", zh: "空间缝合工程" },
                  outcome: { en: "Overpasses + Acoustic Walls", zh: "跨铁连廊 + 双侧吸声墙" },
                  tone: "sky",
                },
                {
                  prompt: { en: "Program Transformation", zh: "业态重塑方向" },
                  outcome: { en: "Creative IP + Market Complex", zh: "铁路 IP 创意文商综合体" },
                  tone: "neutral",
                },
              ],
              caption: {
                en: "Conceptual matrix converting four Dark Folds into architectural, ecological, and cultural renewal.",
                zh: "建筑、铁路、产业与工业文化四大“暗面—明面”折叠转化图谱。",
              },
              media: {
                src: "/images/projects/urban-folds.png",
                alt: {
                  en: "Conversation of two sides of the folds conceptual renewal matrix",
                  zh: "广州西站铁路“明暗折叠”空间与业态更新转化图解",
                },
                lightMat: true,
              },
            },
          ],
        },
        {
          id: "ch2-urban-nodes",
          number: "01.2",
          title: {
            en: "Masterplan & Three Zone Spatial Strategies",
            zh: "总平面统筹与三大特色节点详细设计",
          },
          subtitle: {
            en: "Translating macro corridor logic into wholesale market adaptive reuse, linear commercial-greenway typologies, and Guangmao Freight Museum.",
            zh: "沿铁道依次落位三大关键片区策略：专业市场波浪顶棚改造、铁路商业慢行绿廊，以及广茂货运文化站场再生。",
          },
          sidecarSlides: [
            {
              id: "u-masterplan",
              badge: { en: "Masterplan · 24 Nodes", zh: "总体规划 · 24 节点" },
              heading: {
                en: "24-Node Continuous Corridor along Xizeng & Zhanqian Roads",
                zh: "24 个精细更新节点串联滨江至广州西站段",
              },
              narrative: [
                {
                  en: "Reclaims the disconnected freight line into a continuous slow-mobility green spine uniting Riverside Promenade (#1), Frozen Food Trading Complex (#5), Railway Market (#9), Over-Railway Skywalk (#14), and Guangzhou West Station Museum (#15).",
                  zh: "总平面以退台绿廊与高架步桥连接 #1 滨江漫步道、#5 冷冻食品交易综合体、#9 铁路集市、#14 跨铁空中绿廊与 #15 西站文化博物馆等 24 处节点。",
                },
              ],
              caption: {
                en: "Full masterplan with indexed zoom callouts and 24 programmed spatial anchors.",
                zh: "含放大节点索引及 1–24 号全线公共项目分布的更新总平面图。",
              },
              media: {
                src: "/images/projects/urban-renewal-plan.png",
                alt: {
                  en: "Guangzhou West Station urban renewal masterplan",
                  zh: "广州西站铁路沿线更新总平面设计图",
                },
                lightMat: true,
              },
            },
            {
              id: "u-market",
              badge: { en: "Zone 01 · Market & Rail Car", zh: "片区 01 · 交易市场与车厢单元" },
              heading: {
                en: "Wavy Canopy Market & Detachable Modular Rail-Car Units",
                zh: "轻钢柱廊波浪市场改造 × 可移动折叠车厢系统",
              },
              narrative: [
                {
                  en: "Replaces chaotic wholesale sheds with curved lightweight roofs over steel columns and modular stalls while opening riverfront parking into landscaped civic plazas.",
                  zh: "针对原广弘等低效批发市场，引入圆形钢柱支撑的连续曲面波浪屋面与模块化商铺单元，并将临江停车硬地释放为滨水开放公园。",
                },
                {
                  en: "Designed a kit-of-parts rail car system (Entertainment, Cafe, Reading Pod, Sports Grid, Mini Farm, Rest Corridor) capable of detaching and reconfiguring along track segments on demand.",
                  zh: "同步研发“可拆卸、可拼接、可变开敞度”的七类多功能铁道车厢装置（餐饮、书吧、运动格、微型农场等），沿铁路折叠植入。",
                },
              ],
              caption: {
                en: "Market renovation axonometrics, waterfront de-paving sequence, and 7 modular rail-car typologies.",
                zh: "市场立面与结构拆解、滨水空间释放逻辑及多功能折叠车厢系统设计。",
              },
              media: {
                src: "/images/projects/urban-node-market.png",
                alt: {
                  en: "Trading market building renovation and modular rail car design matrix",
                  zh: "广州西站市场改造逻辑与模块化铁道车厢单元设计",
                },
                lightMat: true,
              },
            },
            {
              id: "u-corridor",
              badge: { en: "Zone 02 · Open Space Spine", zh: "片区 02 · 商住缝合与慢行走廊" },
              heading: {
                en: "Railway Street Typology & Old-Residential Micro-Renewal",
                zh: "跨境商廊组合形态 × 老旧住区微更新与慢行栈道",
              },
              narrative: [
                {
                  en: "Pairs double/sloping-roof commercial street blocks and sky corridors with park amenities (amphitheater steps, basketball/badminton courts, carriage lounges) and rooftop repairs for adjoining old housing.",
                  zh: "梳理双层挑廊、坡屋顶商街与街区渗透通廊，沿线嵌入下沉大台阶、光影秀广场与车厢休憩亭，并为邻接老旧住区增设屋顶花园与底层商铺微修复。",
                },
              ],
              caption: {
                en: "Multi-layer breakdown: Rail spine, cycling trail, event venues, linear greenbelt & residential roof repair.",
                zh: "轨道轴线、骑行道、事件广场、线状与面状绿地及住区微更新分层分解图。",
              },
              media: {
                src: "/images/projects/urban-node-corridor.png",
                alt: {
                  en: "Linear commercial street morphology and residential micro-renewal layered diagrams",
                  zh: "沿铁商业界面形态、户外活动设施与邻里住区微更新图解",
                },
                lightMat: true,
              },
            },
            {
              id: "u-freight",
              badge: { en: "Zone 03 · Freight Heritage", zh: "片区 03 · 广茂货运文化站场" },
              heading: {
                en: "Three-Step Adaptive Reuse of Guangmao Freight Hub",
                zh: "三步法活化广茂集装箱货运旧址（广雅文化轴联动）",
              },
              narrative: [
                {
                  en: "Preserves industrial concrete, yellow painted walls, and perforated metal textures (Step 1) before inserting sky-bridges linking Liuhua Park and Guangya High Street (Step 2), reprogramming obsolete warehouses into sand-table museums, VR train exhibits, and outdoor locomotive stages (Step 3).",
                  zh: "保留红砖、清水混凝土与穿孔金属板工业质感，经挖潜悬挑扩建（Step 1）与天桥廊道衔接流花公园—广雅中学文化轴（Step 2），植入火车头露天剧场、沙盘展厅与 VR 工业文化馆（Step 3）。",
                },
              ],
              caption: {
                en: "Warehouse facade material palette, structural insertion steps, and cultural festival programming.",
                zh: "货运站场建筑界面修复、天桥跨街缝合与文化策展功能置换图解。",
              },
              media: {
                src: "/images/projects/urban-node-freight.png",
                alt: {
                  en: "Three-step freight hub recovery and skybridge connection drawings",
                  zh: "广茂货运站场三步建筑再生、跨街连廊与文化复兴策略图",
                },
                lightMat: true,
              },
            },
          ],
          wideFigure: {
            badge: { en: "Panoramic Axonometric", zh: "全景设计鸟瞰" },
            title: {
              en: "Full-Corridor Urban Renewal Rendering along Guangzhou West Station",
              zh: "广州西站废弃铁路走廊更新全景轴测表现图",
            },
            src: "/images/projects/urban-renewal-cover.png",
            alt: {
              en: "Panoramic bird's-eye rendering of regenerated railway parks and industrial heritage blocks",
              zh: "广州西站铁路再生全景鸟瞰渲染图",
            },
            caption: {
              en: "Unified corridor view from Pearl Riverfront industrial warehouses through landscaped tracks to Guangya Cultural District.",
              zh: "自珠江滨水仓场经线性铁路公园直抵广雅文化街区的全段再生效果。",
            },
            lightMat: true,
          },
        },
      ],
      conclusion: null,
    },
    {
      id: "sector-residential-design",
      badge: { en: "Track 02 · Residential", zh: "板块 02 · 住区建筑设计" },
      label: {
        en: "Tianhe Intergenerational Future Community (2035)",
        zh: "天河高校圈 2035 代际互助未来社区建筑设计",
      },
      meta: { en: "Community Scale", zh: "住区与单体尺度" },
      summary: {
        en: "Aging + youth co-existence survey, Sharing Living matrix, -1F/-2F car-free radial masterplan, and 21.7–65.3 m² modular steel units.",
        zh: "代际需求调研诊断、“共享+共善”设计框架、地下双层人车分流总平与 21.7–65.3 m² 模块化装配户型。",
      },
      chapters: [
        {
          id: "ch1-res-diagnosis",
          number: "02.1",
          title: {
            en: "Demographic Conflict Diagnosis & 'Sharing Living' Matrix",
            zh: "老幼共存痛点诊断与“共享—共善”设计推导框架",
          },
          subtitle: {
            en: "Bridging elderly isolation (30%+ aging by 2050) and high housing stress among university youth inside Tianhe's academic cluster.",
            zh: "直面高校周边“青年高流动性与买房压力”并存“独居长者激增（2050 老龄率超 30%）”的结构性矛盾。",
          },
          sidecarSlides: [
            {
              id: "r-survey",
              badge: { en: "Site & Population", zh: "人口结构与问卷诊断" },
              heading: {
                en: "Quantifying Youth vs. Vulnerable Elderly Spatial Needs",
                zh: "社会群体与学生人群需求雷达图及老化预警",
              },
              narrative: [
                {
                  en: "Site census documents 2,950 elderly residents alongside university youth around SCUT and South China Agricultural University. Field surveys expose overgrown alley congestion, acoustic disturbance (2.1/5 score), and severe parking deficiency.",
                  zh: "基地紧邻多所高校与科研院所，场地内同时聚集 2,950 位高龄老人与高频流动青年学生；问卷与现场踏勘显示噪声（评分 2.1）、人车混行与公共交往空间匮乏最受诟病。",
                },
                {
                  en: "Student respondents prioritize walkable safety (63.24%) and quiet streetscapes (58.82%), while families demand multi-scale open plazas and barrier-free access.",
                  zh: "学生群体高达 63.24% 看重步行安全与 58.82% 注重环境舒适度，构成代际共享街区的设计锚点。",
                },
              ],
              verdicts: [
                {
                  prompt: { en: "China 60+ Projection (2050)", zh: "中国 2050 老龄化预测" },
                  outcome: { en: "Exceeding 30% Deep Aging", zh: "突破 30%（深度老龄社会）" },
                  tone: "sky",
                },
                {
                  prompt: { en: "Walkability Safety Priority", zh: "青年步行安全诉求权重" },
                  outcome: { en: "63.24% Highest Demand", zh: "63.24% 核心优先项" },
                  tone: "neutral",
                },
              ],
              caption: {
                en: "Site context, 2010–2050 population aging pyramid, land-use map, and dual questionnaire charts.",
                zh: "区位交通、中国老龄化预测、基地现状问题与双人群问卷需求图谱。",
              },
              media: {
                src: "/images/projects/res-diagnosis.png",
                alt: {
                  en: "Tianhe site analysis, population aging predictions, and questionnaire findings",
                  zh: "天河未来社区区位、人口结构分析与双群体需求问卷图",
                },
                lightMat: true,
              },
            },
            {
              id: "r-strategy",
              badge: { en: "Framework Logic", zh: "空间推导矩阵" },
              heading: {
                en: "Direction → Target ('Sharing Living' & 'Common Good') → Measure",
                zh: "“共享居住 + 共善生活”六维空间转化图谱",
              },
              narrative: [
                {
                  en: "Translates social atomization, elderly loneliness, and youth rent stress into two parallel targets: Sharing Living (co-living modules, interactive rooftop farms, loop parcel-delivery tracks) and Common Good Life (universal design, mutual care hubs, multi-dimensional car-free transit).",
                  zh: "围绕消除社会原子化与居住压力，拆解出“共居模块 + 参与式共享农场 + 智能物流轨道”与“适老互助 + 立体园林 + 全龄无车社区”六大落实路径。",
                },
              ],
              caption: {
                en: "Matrix linking social diagnosis to architectural & technological spatial measures.",
                zh: "从社会原子化痛点直达建筑单体与社区系统的策略逻辑图。",
              },
              media: {
                src: "/images/projects/res-strategy.png",
                alt: {
                  en: "Sharing Living and Common Good Life architectural strategy logic diagram",
                  zh: "“共享居住”与“共善生活”住区建筑策略推导图",
                },
                lightMat: true,
              },
            },
          ],
        },
        {
          id: "ch2-res-architecture",
          number: "02.2",
          title: {
            en: "Car-Free Radial Masterplan & Galvanized-Steel Modular Units",
            zh: "双层地下人车分流总平与轻钢模块化共居单元",
          },
          subtitle: {
            en: "Vertical zoning with surface parks for pedestrians, -1F community circulation, -2F through-traffic, and replaceable steel-frame dwelling capsules.",
            zh: "实现地面 100% 全龄无车慢行公园，并将 21.7–65.3 m² 轻钢模块化单元嵌入物流与护理轨道系统。",
          },
          sidecarSlides: [
            {
              id: "r-masterplan",
              badge: { en: "Radial Masterplan", zh: "核心放射总平" },
              heading: {
                en: "12 Integrated Programs & Multi-Level Circulation (-1F / -2F)",
                zh: "地铁 TOD 联动 × 12 类全龄配套与地下三层竖向分流",
              },
              narrative: [
                {
                  en: "A radial civic hub anchors Youth Apartment towers (#1), Co-living & Shared Apartments (#3–4), Kindergarten & Primary School (#6–7), and Preserved Housing (#12) around direct subway portals.",
                  zh: "总平以地铁口为核心放射布局：青年公寓塔楼（#1）、代际共居组团（#3–4）、幼儿园与小学（#6–7）及保留住宅（#12）沿中心绿环有序展开。",
                },
                {
                  en: "Multi-level transport diagram routes internal residential vehicles to Basement -1 and city through-traffic to Basement -2, returning the entire ground plane and terraced podium decks to pedestrians.",
                  zh: "立体交通体系将住区内部车行导入地下一层（-1F），城市过境车流下沉至地下二层（-2F），彻底释放首层花园与二层空中步行系统。",
                },
              ],
              caption: {
                en: "Masterplan, sky-bridge perspective sketches, and six analytical structure layers.",
                zh: "12 项功能总平面、空中连廊透视及六大结构分解图层。",
              },
              media: {
                src: "/images/projects/res-masterplan.png",
                alt: {
                  en: "Tianhe intergenerational residential masterplan and 6 analytical structure layers",
                  zh: "天河代际未来社区总平面与六维结构分解图",
                },
                lightMat: true,
              },
            },
            {
              id: "r-axon",
              badge: { en: "Cutaway Axonometric", zh: "立体剖面轴测" },
              heading: {
                en: "High-Rise Youth Towers Meet Terraced Co-Living Podiums",
                zh: "青年高层塔楼与退台式老年共居组团剖透视",
              },
              narrative: [
                {
                  en: "Full section-perspective cut through the double-level basement garage, sunk transit concourse, landscaped podium bridges, and stepped residential terraces allowing seamless daily encounters across generations.",
                  zh: "全剖轴测直观展现双层地下车库结构、轨道换乘核、多层立体退台农场，以及鼓励长幼自然偶遇的高差广场空间。",
                },
              ],
              caption: {
                en: "Sectional axonometric cut showing structural slab hierarchy and multi-level underground decks.",
                zh: "完整展示地上退台与地下双层路网剖面关系的高精建筑剖透视图。",
              },
              media: {
                src: "/images/projects/urban-community.png",
                alt: {
                  en: "Sectional perspective cutaway of intergenerational residential community",
                  zh: "天河代际互助未来社区全剖轴测表现图",
                },
                lightMat: true,
              },
            },
            {
              id: "r-units",
              badge: { en: "Modular Tectonics", zh: "装配式户型体系" },
              heading: {
                en: "5 Industrialized Typologies (21.7 m² to 65.3 m²) + Track Delivery",
                zh: "21.7 m² 单身单元至 65.3 m² 跨代共居复式（含物流轨道）",
              },
              narrative: [
                {
                  en: "Engineered from galvanized light-steel structural cages and aluminum buckle cladding against Guangzhou humidity, termite damage, and rainwater corrosion.",
                  zh: "针对岭南湿热气候，采用热镀锌轻钢龙骨网格与铝扣板护面组合外壳，防白蚁且抗雨水腐蚀。",
                },
                {
                  en: "Five floor plans flex smoothly as household demographics shift — from 21.7 m² Bachelor studio to 65.3 m² Shared Tenant split-suite housing a Youth Bedroom beside an Elderly Bedroom along a shared logistics delivery track.",
                  zh: "五款标准化模数户型涵盖 21.7 m² 单身公寓至 65.3 m² 青年+长者分隔套型（设独立客厅与各自卧室），户门外均接入环形无人配送轨道。",
                },
              ],
              caption: {
                en: "Floor plans and exploded structural assemblies (Aluminum cladding, Light-steel cage, Interior partition).",
                zh: "5 套全尺寸装配式户型平面与轻钢结构—围护铝板—内装分层爆炸图。",
              },
              media: {
                src: "/images/projects/res-modular-units.png",
                alt: {
                  en: "Modular living floor plans and galvanized steel exploded structural diagrams",
                  zh: "天河社区模块化轻钢住宅户型与构造爆炸图",
                },
                lightMat: true,
              },
            },
          ],
          wideFigure: {
            badge: { en: "Sectional Cutaway", zh: "立体全剖轴测" },
            title: {
              en: "Intergenerational Community Section & Multi-Level Ground Plane",
              zh: "天河代际未来社区地下双层交通与立体公园全剖透视图",
            },
            src: "/images/projects/urban-community.png",
            alt: {
              en: "Full sectional perspective cutaway of Tianhe intergenerational residential community",
              zh: "天河代际互助未来社区完整剖透视图",
            },
            caption: {
              en: "Vertical separation placing vehicles at -1F/-2F while terraces stitch youth towers and senior gardens.",
              zh: "车流下沉至 -1F/-2F 后，多层退台绿化串联高层青年公寓与长者居所。",
            },
            lightMat: true,
          },
        },
      ],
      conclusion: null,
    },
    {
      id: "sector-water-science-grad",
      badge: { en: "Track 03 · BEng Thesis", zh: "板块 03 · 融合水科学毕设" },
      label: {
        en: "Water-Resilient Urban Renewal: Baiyun Hub (5.01 km²)",
        zh: "广州白云站片区·融合水科学的城市更新（2025 毕设）",
      },
      meta: { en: "SWMM + 5.01 km² Hub", zh: "SWMM 水文 + 片区设计" },
      summary: {
        en: "SWMM P=50/100-year hydrological modeling, LID allocation, Baiyun Hub dual-axis structure, 5.01 km² masterplan & underground retention section.",
        zh: "SWMM 50/100 年一遇雨洪模拟、LID 设施配比、白云枢纽双轴空间结构、5.01 km² 总平面与地下调蓄池节点设计。",
      },
      chapters: [
        {
          id: "ch1-swmm-hydrology",
          number: "03.1",
          title: {
            en: "SWMM Hydrological Modelling & Water-Urban Coupling",
            zh: "SWMM 水文模拟建模与“城水双反馈”设计流程",
          },
          subtitle: {
            en: "Calibrating 5.01 km² land-use imperviousness and subcatchment LID deployment against 50-year and 100-year storm return periods.",
            zh: "在用地布局阶段直接嵌入 SWMM 水文模型：先以下垫面不透水率反校用地规划，再按 P=50 年与 P=100 年重现期布设 LID 设施与调蓄池削峰。",
          },
          sidecarSlides: [
            {
              id: "g-swmm-workflow",
              badge: { en: "SWMM Workflow", zh: "城水耦合机制" },
              heading: {
                en: "Dual-Loop Calibration Between Land-Use Planning & SWMM",
                zh: "“下垫面减排校验 → LID 削峰调整”双闭环水城设计流程",
              },
              narrative: [
                {
                  en: "Coupled hydrological validation directly into spatial planning across the flood-prone Xinshi Stream watershed (34 km² catchment, 5.01 km² core urban design zone around Guangzhou Baiyun Station).",
                  zh: "针对新市涌易涝小流域，构建土地规划与 SWMM 水文模型双向迭代流程：第一重循环由土地用地规划核算下垫面不透水率并代入 SWMM 检验源头减排是否达标。",
                },
                {
                  en: "Once land allocations pass source-reduction thresholds, subcatchments guide targeted LID measures, underground storage pools, and embankment retrofits until secondary SWMM runs verify storm peak attenuation.",
                  zh: "用地确立后，进一步划定子汇水区并布设雨水花园、植草沟与调蓄池，二次代入 SWMM 模型迭代验证削峰效果，直至形成最终城市设计方案。",
                },
              ],
              caption: {
                en: "Iterative water-urban feedback loop connecting impervious surface thresholds, subcatchment LID sizing, and SWMM checks.",
                zh: "土地下垫面不透水率校验与 LID 蓄排削峰双轮 SWMM 反馈流程图。",
              },
              media: {
                src: "/images/projects/grad-swmm-workflow.jpg",
                alt: {
                  en: "Flowchart coupling urban land-use planning with SWMM hydrological validation loops",
                  zh: "城市设计用地规划与 SWMM 水文模型双向验证流程图",
                },
                lightMat: true,
              },
            },
            {
              id: "g-swmm-lid",
              badge: { en: "Subcatchment LID", zh: "LID 配比布局" },
              heading: {
                en: "Sponge City Facility Placement & Subcatchment Percentage Sizing",
                zh: "子汇水区 LID 占地百分比核定与三类过程控制设施落位",
              },
              narrative: [
                {
                  en: "Mapped peak-runoff and node-flooding hotspots along Airport Road and the Baiyun Station periphery, assigning subcatchment LID coverage ratios (0–30%) tailored to local runoff deficits.",
                  zh: "识别机场路与白云站周边积水节点，依据各子汇水区水文压力核定 0–30% 分级 LID 占地比例。",
                },
                {
                  en: "Allocated vegetated swales, rain gardens, bioretention ponds, and sunken greenbelts into street setbacks, pocket plazas, and residential courtyards.",
                  zh: "在街角广场、道路退界与住区内部嵌入植草沟、雨水花园、下沉绿地与生物滞留池，实现过程渗透与径流延迟。",
                },
              ],
              caption: {
                en: "Plan view of vegetated swales, rain gardens, and bioretention cells paired with subcatchment LID percentages.",
                zh: "植草沟、雨水花园、生物滞留池空间分布与子汇水区 LID 占比分级图。",
              },
              media: {
                src: "/images/projects/grad-swmm-lid-layout.jpg",
                alt: {
                  en: "Subcatchment LID percentage choropleth and green infrastructure layout plan",
                  zh: "白云站片区 LID 海绵设施平面落位与子汇水区占比图",
                },
                lightMat: true,
              },
            },
            {
              id: "g-swmm-sim",
              badge: { en: "P=50 & P=100 Yr", zh: "极端暴雨校验" },
              heading: {
                en: "SWMM Simulation: Baseline vs. Post-LID Peak Runoff & Flood Volume",
                zh: "SWMM 模型 50 年/100 年一遇暴雨对比（无 LID vs. 布设 LID）",
              },
              narrative: [
                {
                  en: "Simulated baseline vs. post-LID scenarios inside SWMM across P=50-year Peak Runoff, P=100-year Peak Runoff, and P=100-year Runoff Coefficient (0.20–0.80).",
                  zh: "在 SWMM 中对照模拟了 P=50 年峰值径流、P=100 年峰值径流及 P=100 年综合径流系数（0.20–0.80），覆盖站西与站东核心商务子汇水区。",
                },
                {
                  en: "Both west and east Baiyun Station subcatchments exhibit visibly lower peak runoff intensities (mm/hr), smaller node flood volumes (Mltr), and shorter link surcharge durations after LID integration.",
                  zh: "结果显示布设 LID 措施后，白云站东西两侧高密度商务区在百年一遇极端降雨下的节点溢流量（Mltr）、峰值径流强度及管段充满时长均呈明显下降。",
                },
              ],
              verdicts: [
                {
                  prompt: { en: "Design Storm Return Periods", zh: "SWMM 校验降雨重现期" },
                  outcome: { en: "P = 50 yr & 100 yr", zh: "50 年 / 100 年一遇对照" },
                  tone: "sky",
                },
                {
                  prompt: { en: "Modelled Outputs", zh: "量化评价指标" },
                  outcome: { en: "Peak Runoff & Coeff", zh: "径流峰值 + 径流系数 + 积水体量" },
                  tone: "neutral",
                },
              ],
              caption: {
                en: "SWMM spatial comparison maps before and after LID insertion under 50-year and 100-year storms.",
                zh: "无 LID 与布设 LID 两种情景在 P=50 年及 P=100 年降雨下的 SWMM 模拟对照图。",
              },
              media: {
                src: "/images/projects/grad-swmm-lid-sim.jpg",
                alt: {
                  en: "SWMM simulation comparing no-LID baseline and LID plan across 50-year and 100-year storm events",
                  zh: "SWMM 模型 P=50年/P=100年峰值径流与径流系数前后对比结果图",
                },
                lightMat: true,
              },
            },
          ],
        },
        {
          id: "ch2-baiyun-masterplan",
          number: "03.2",
          title: {
            en: "5.01 km² Baiyun Hub Masterplan & Axis Design",
            zh: "白云枢纽 5.01 km² 片区统筹总平面、鸟瞰与水轴节点",
          },
          subtitle: {
            en: "From existing urban-village fragmentation diagnosis to a 40-node masterplan integrating Shijing River, Baiyun Station TOD, and underground retention parks.",
            zh: "衔接白云站国际枢纽与白云山生态基底，由问题凝练、双轴结构落实至 40 处功能地块总平及中轴地下调蓄公园。",
          },
          sidecarSlides: [
            {
              id: "g-diagnosis",
              badge: { en: "Site Diagnosis", zh: "现状评估凝练" },
              heading: {
                en: "Untangling Severed Corridors Between Shijing River & Baiyun Mountain",
                zh: "站城割裂、村中作坊与蓝绿破碎化三维现状评估",
              },
              narrative: [
                {
                  en: "Mapped physical severances separating Shijing River, Guangzhou Baiyun Station, Xiaogang urban village workshops, and Baiyun Cultural Plaza — identifying disconnected slow-mobility axes and fragmented drainage corridors.",
                  zh: "以三维轴测梳理石井河—广州白云站—萧岗城中村—白云文化广场一线的真实症结：低端村级作坊盘踞、站前慢行失序且东西蓝绿通廊被枢纽高架彻底阻断。",
                },
              ],
              caption: {
                en: "3D diagnostic mapping urban-village congestion, vehicular barriers, and fragmented blue-green assets.",
                zh: "片区城市更新三维问题凝练：交通衔接断点、低效产业斑块与破碎蓝绿廊道。",
              },
              media: {
                src: "/images/projects/grad-diagnosis.jpg",
                alt: {
                  en: "3D urban problem diagnosis across Baiyun Station and Shijing River",
                  zh: "广州白云站片区现状评估与问题凝练三维轴测图",
                },
                lightMat: true,
              },
            },
            {
              id: "g-structure",
              badge: { en: "Spatial Structure", zh: "双轴空间结构" },
              heading: {
                en: "Twin Commercial & Eco-Corridor Axes Anchoring the Hub to Baiyun Mountain",
                zh: "“时尚商务商业轴 × 景观绿带水轴”串联站城与白云山",
              },
              narrative: [
                {
                  en: "Organized the 5.01 km² redevelopment around Baiyun Hub along two parallel spines: a Fashion Commerce Axis and an Ecological Greenbelt Spine stitched southward by water corridors leading directly to Baiyun Mountain.",
                  zh: "确立“白云枢纽核心 + 东西双轴”整体骨架：北侧塑造站城一体时尚商务商业带，南侧贯通串联净水节点与湿地广场的生态蓝绿轴线直望白云山。",
                },
              ],
              caption: {
                en: "Dual-axis spatial structure connecting Baiyun Station, exhibition clusters, and ecological core.",
                zh: "围绕白云站与会展核心建立的商办—生态双轴多节点空间结构图。",
              },
              media: {
                src: "/images/projects/grad-spatial-structure.jpg",
                alt: {
                  en: "Dual-axis spatial structure linking Baiyun Station hub to Baiyun Mountain",
                  zh: "白云枢纽片区双轴多核心空间结构规划图",
                },
                lightMat: true,
              },
            },
            {
              id: "g-masterplan",
              badge: { en: "Masterplan · 5.01 km²", zh: "片区总平面图" },
              heading: {
                en: "40-Program Detailed Masterplan Across Shijing River & Hub District",
                zh: "涵盖 40 项细分功能地块的 5.01 km² 详细城市设计总平面",
              },
              narrative: [
                {
                  en: "Coordinated 40 urban programs (1.00 km² housing, 0.72 km² commerce & office, 0.98 km² parks, 0.28 km² water, 0.20 km² transit hub) — reserving water-purification districts (#1, #19) along Xinshi Stream alongside tech-fashion blocks and TOD plazas.",
                  zh: "统筹住宅（1.00 km²）、商办（0.72 km²）、公园绿地（0.98 km²）及水域（0.28 km²）指标平衡，沿新市涌和石井河精细落位净水管理区（#1、#19）、中轴商街与代际社区等 40 个地块。",
                },
              ],
              caption: {
                en: "Full 5.01 km² masterplan drawing integrating transit hub, riverfront parks, and 40 indexed blocks.",
                zh: "统筹广州白云站、石井河滨水公园及 40 项地块的片区详细总平面图。",
              },
              media: {
                src: "/images/projects/grad-masterplan.jpg",
                alt: {
                  en: "5.01 sq km Baiyun Hub urban renewal masterplan with 40 programmed blocks",
                  zh: "5.01 平方公里白云站片区城市更新详细总平面图",
                },
                lightMat: true,
              },
            },
            {
              id: "g-hub-axon",
              badge: { en: "Hub Gateway Zone", zh: "枢纽门户分区" },
              heading: {
                en: "Station-East Business Belt, Expo Anchors & Residential Podiums",
                zh: "枢纽门户商务区：站东商办带与产居融合界面设计",
              },
              narrative: [
                {
                  en: "Layered higher-density commercial headquarters and exhibition landmarks beside Baiyun Station terminals, tapering into permeable green corridors and intergenerational housing blocks toward the east.",
                  zh: "依托白云站东广场集约布置轨道创新走廊与总部商务塔楼，以中轴景观公园向外渐次过渡为低密度产居社区与滨水居住组团。",
                },
              ],
              caption: {
                en: "Detailed programmatic massing of Baiyun Station Gateway Business District.",
                zh: "紧邻白云站的枢纽门户商务区建筑体量与功能定位轴测图。",
              },
              media: {
                src: "/images/projects/grad-hub-axon.jpg",
                alt: {
                  en: "Baiyun Station gateway business district massing axonometric",
                  zh: "白云站枢纽门户商务区功能与体量轴测分析图",
                },
                lightMat: true,
              },
            },
            {
              id: "g-retention-section",
              badge: { en: "Hydro-Spatial Section", zh: "调蓄绿轴剖透视" },
              heading: {
                en: "Underground Stormwater Retention Tanks Beneath Park Commerce",
                zh: "“公园商业 + 地下调蓄池”复合剖面落地水安全策略",
              },
              narrative: [
                {
                  en: "Converted central axial greenbelts into dual-purpose civic infrastructure: sunken stormwater retention tanks below grade reduce node flooding identified in SWMM runs while keeping the street plane lush, active, and commercial.",
                  zh: "将 SWMM 定位的核心汇水节点转化为地上地下立体复合空间——地面保持连贯的林荫慢行商业街区，绿地下方嵌入地下雨水调蓄池消纳洪峰水量。",
                },
              ],
              caption: {
                en: "Sectional perspective pairing underground stormwater retention pool with park-retail corridor.",
                zh: "展示地下雨水调蓄池与地上中轴商业、中轴绿地耦合关系的剖透视图。",
              },
              media: {
                src: "/images/projects/grad-retention-section.jpg",
                alt: {
                  en: "Sectional perspective of underground stormwater retention tank beneath landscaped commercial axis",
                  zh: "中轴绿地水设施地下调蓄池与商业慢行空间剖透视图",
                },
                lightMat: true,
              },
            },
          ],
          wideFigure: {
            badge: { en: "Bird's-Eye Panorama", zh: "全区设计鸟瞰" },
            title: {
              en: "5.01 km² Baiyun Hub Water-Resilient Urban Renewal Rendering",
              zh: "广州白云站片区城市更新全区设计鸟瞰表现图",
            },
            src: "/images/projects/grad-birdseye.jpg",
            alt: {
              en: "Bird's-eye panoramic urban design rendering from Shijing River through Baiyun Hub to Baiyun Mountain",
              zh: "广州白云站片区自石井河延展至白云山脚的城市更新全区鸟瞰图",
            },
            caption: {
              en: "Full panorama bridging Shijing River waterfront parks, Baiyun Hub towers, and Baiyun Mountain foothills.",
              zh: "自西侧石井河滨水带、白云站枢纽核心一路串联至东侧会展公园与白云山麓的全景鸟瞰效果。",
            },
            lightMat: true,
          },
        },
      ],
      conclusion: null,
    },
  ],
  references: [
    "Wu, K. (2024). Undergraduate Architectural & Urban Design Portfolio — South China University of Technology (SCUT).",
    "Track 01: Urban Renewal Design Along Abandoned Railway Lines near Guangzhou West Station.",
    "Track 02: Future Community Design Featuring Intergenerational Living in Tianhe District (2035).",
    "Track 03: Water-Science Coupled Urban Renewal Design for Baiyun Hub & Xinshi Stream (2025 BEng Graduation Thesis).",
  ],
};

export default function UrbanRenewalDesignPage() {
  return <StoryMapTemplate content={CONTENT} />;
}
