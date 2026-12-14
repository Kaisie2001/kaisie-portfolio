import type { Metadata } from "next";
import {
  StoryMapTemplate,
  type StoryMapContent,
} from "@/components/work/StoryMapTemplate";

export const metadata: Metadata = {
  title:
    "Guangzhou West Station Railway Renewal — StoryMap Presentation",
  description:
    "Undergraduate urban renewal design transforming the abandoned railway freight corridor near Guangzhou West Station via potential evaluation, Dark/Light Folds theory, and 24 connected nodes.",
};

const CONTENT: StoryMapContent = {
  number: "10",
  year: "2024",
  domain: {
    en: "Urban Renewal Studio · SCUT",
    zh: "城市更新设计 · 华南理工",
  },
  title: {
    en: "Guangzhou West Station Abandoned Railway \"Dark/Light Folds\" Renewal",
    zh: "广州西站废弃铁路“明暗折叠”城市更新设计",
  },
  subtitle: {
    en: "Transforming severed freight rail corridors in Xicun industrial belt into a 24-node civic greenway through AHP potential scoring, Dark/Light Folds spatial translation, and modular rail-car pods.",
    zh: "面向西村百年工业遗产廊道，建立七区段多因子潜力评价体系与“明暗折叠”转化模型，通过波浪市场、可重构多功能车厢及跨铁连廊打造 24 节点连续公共脊柱。",
  },
  role: {
    en: "Lead Urban Designer · SCUT BEng",
    zh: "主创城市设计师 · 华南理工大学",
  },
  methods: "AHP Potential Evaluation · ArcGIS · Rhino · AutoCAD · Photoshop",
  outcome: {
    en: "24-Node Corridor Masterplan & Modular Rail-Car Kit-of-Parts",
    zh: "完成 24 节点更新总平面与三大特色片区详细设计",
  },
  coverMedia: {
    src: "/images/projects/urban-renewal-cover.png",
    alt: {
      en: "Bird's-eye axonometric rendering of Guangzhou West Station abandoned railway urban renewal",
      zh: "广州西站废弃铁路沿线城市更新全景鸟瞰轴测图",
    },
    lightMat: true,
    fit: "contain",
  },
  actions: [
    {
      label: { en: "Download Portfolio PDF", zh: "下载本科设计作品集 PDF" },
      href: "/docs/undergrad-urban-design-portfolio.pdf",
      external: true,
      primary: true,
    },
  ],
  executiveSummary: {
    heading: {
      en: "Repairing Divided Industrial Corridors Without Erasing Memory",
      zh: "修补被废弃铁道割裂的城市街区与工业记忆",
    },
    paragraphs: [
      {
        en: "From Guangzhou West Station (1907) and Xicun Waterworks (1908) to Guangzhou Cement Plant (1928), rail tracks once powered South China's industrial core before turning into noisy barriers separating neighborhoods.",
        zh: "从 1907 年广州西站到西村水厂、广东水泥厂，历史铁道曾支撑片区工业繁荣，却在产业外迁后形成分隔住区与商业的消极灰空间。",
      },
      {
        en: "Before drawing masterplan lines, seven rail segments were quantitatively evaluated across cultural tourism, slow mobility, and public revitalization criteria — pairing Dark Fold problems directly with modular architecture, acoustic walls, and skybridges.",
        zh: "方案先通过七大区段潜力定量评估识别优势锚点，再提出“暗面—明面”折叠转化逻辑，在不大拆大建的前提下激活滨江市场、慢行走廊与广茂货运遗存。",
      },
    ],
    stats: [
      {
        value: "9 Sites",
        label: { en: "Industrial Heritage Timeline (1907–2002)", zh: "西村工业历史坐标（1907–2002）" },
      },
      {
        value: "7 Segments",
        label: { en: "Weighted AHP Corridor Scoring", zh: "沿线七区段多因子潜力评价" },
      },
      {
        value: "24 Nodes",
        label: { en: "Programmed Civic Greenway Anchors", zh: "连续公共绿廊 24 处核心节点" },
      },
    ],
    sideMedia: {
      src: "/images/projects/urban-renewal-plan.png",
      alt: {
        en: "24-node masterplan of Guangzhou West Station railway renewal corridor",
        zh: "广州西站废弃铁路沿线 24 节点更新总平面图",
      },
      caption: {
        en: "Masterplan unifying riverside markets, Xicun industrial relics, and Guangya school axis across 24 nodes.",
        zh: "统筹滨江市场、西村工业遗存与广雅文化轴线的 24 节点更新总平面。",
      },
      lightMat: true,
    },
  },
  chapters: [
    {
      id: "ch1-urban-diagnosis",
      number: "01",
      title: {
        en: "Site Memory & Multi-Criteria Development Potential Model",
        zh: "场地记忆图谱、七区段潜力模型与“明暗折叠”理念",
      },
      subtitle: {
        en: "Quantifying cultural tourism, slow transportation, and public revitalization potential along Xicun industrial heritage.",
        zh: "串联西村九大历史工业坐标并评估各段更新主导方向，继而构建“暗面—明面”空间转译矩阵。",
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
      number: "02",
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
  references: [
    "Wu, K. (2024). Urban Renewal Design Along the Abandoned Railway Lines near Guangzhou West Station — Urban Design Studio, South China University of Technology (SCUT).",
  ],
};

export default function UrbanRenewalDesignPage() {
  return <StoryMapTemplate content={CONTENT} />;
}
