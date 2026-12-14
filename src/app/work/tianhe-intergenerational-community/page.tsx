import type { Metadata } from "next";
import {
  StoryMapTemplate,
  type StoryMapContent,
} from "@/components/work/StoryMapTemplate";

export const metadata: Metadata = {
  title:
    "Tianhe Intergenerational Future Community Architecture (2035) — StoryMap",
  description:
    "Undergraduate residential studio designing a car-free intergenerational community in Tianhe with -1F/-2F underground circulation and 21.7–65.3 m² modular steel units.",
};

const CONTENT: StoryMapContent = {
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
  subtitle: {
    en: "Addressing youth housing pressure and elderly loneliness around Tianhe's university cluster through a radial -1F/-2F car-free masterplan and 21.7–65.3 m² galvanized light-steel co-living units.",
    zh: "直面高校周边青年高流动性住房压力与独居长者孤独感，通过地铁 TOD 放射总平、-1F/-2F 立体人车分流及 21.7–65.3 m² 轻钢模块化户型构建全龄共享住区。",
  },
  role: {
    en: "Residential Architect & Lead Urban Designer · SCUT BEng",
    zh: "主创住区与建筑设计师 · 华南理工大学",
  },
  methods:
    "Demographic Survey Modelling · Rhino Cutaway · AutoCAD · Galvanized Light-Steel Modularity",
  outcome: {
    en: "Full Car-Free Ground Plane & 5 Convertible Modular Living Typologies",
    zh: "实现地面 100% 步行无车化，并形成 5 款标准化装配式共居单体",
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
      label: { en: "Download Portfolio PDF", zh: "下载本科设计作品集 PDF" },
      href: "/docs/undergrad-urban-design-portfolio.pdf",
      external: true,
      primary: true,
    },
  ],
  executiveSummary: {
    heading: {
      en: "Co-Living Systems Bridging Aging & Youth Affordability",
      zh: "以模块化共享居住破解“老龄孤独 + 青年高压”结构矛盾",
    },
    paragraphs: [
      {
        en: "Surrounding SCUT and South China Agricultural University, field surveys recorded 2,950 elderly residents living beside mobile student renters amid noisy traffic and scarce public spaces.",
        zh: "基地毗邻多所高校与科研机构，场地内共存 2,950 位高龄老人与大量青年学生。调研问卷暴露出噪声干扰（2.1/5 分）、混行拥堵以及交互绿地匮乏等痛点。",
      },
      {
        en: "The proposal separates through-traffic underground (-1F / -2F), lifts terraced communal farms above ground, and introduces convertible galvanized-steel housing pods along an automated parcel delivery track.",
        zh: "方案通过双层地下道路释放地面连续立体公园，并引入耐湿热防白蚁的镀锌轻钢模块化单元，让单身青年与银发家庭在同一建筑框体下实现灵活拼合共居。",
      },
    ],
    stats: [
      {
        value: "30%+ (2050)",
        label: { en: "Projected Deep Aging Context", zh: "中国 2050 深度老龄化预警背景" },
      },
      {
        value: "-1F / -2F",
        label: { en: "Two-Tier Underground Transit Decks", zh: "双层地下人车分流交通体系" },
      },
      {
        value: "21.7–65.3 m²",
        label: { en: "Modular Galvanized-Steel Floor Plans", zh: "五款模块化装配式户型区间" },
      },
    ],
    sideMedia: {
      src: "/images/projects/res-masterplan.png",
      alt: {
        en: "Tianhe intergenerational residential masterplan and 6 analytical structure layers",
        zh: "天河代际未来社区总平面与六维结构分解图",
      },
      caption: {
        en: "Radial TOD masterplan uniting youth towers, terraced senior co-living, schools, and underground roadways.",
        zh: "地铁 TOD 核心放射总平，串联青年塔楼、适老退台与地下双层路网。",
      },
      lightMat: true,
    },
  },
  chapters: [
    {
      id: "ch1-res-diagnosis",
      number: "01",
      title: {
        en: "Demographic Conflict Diagnosis & 'Sharing Living' Matrix",
        zh: "老幼共存痛点诊断与“共享—共善”设计推导框架",
      },
      subtitle: {
        en: "Quantifying dual population priorities across site questionnaires before translating social conflicts into concrete spatial measures.",
        zh: "量化对比社会居民与高校学生两类核心人群需求问卷，构建从痛点直达空间措施的推导框架。",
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
              zh: "场地内同时聚集 2,950 位高龄老人与高频流动青年学生；问卷与现场踏勘显示噪声（评分 2.1）、人车混行与公共交往空间匮乏最受诟病。",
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
      number: "02",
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
  references: [
    "Wu, K. (2024). Future Community Design Featuring Intergenerational Living in Tianhe District (2035) — Residential Architecture Studio, South China University of Technology (SCUT).",
  ],
};

export default function TianheIntergenerationalCommunityPage() {
  return <StoryMapTemplate content={CONTENT} />;
}
