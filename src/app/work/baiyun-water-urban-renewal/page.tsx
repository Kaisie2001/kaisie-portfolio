import type { Metadata } from "next";
import {
  StoryMapTemplate,
  type StoryMapContent,
} from "@/components/work/StoryMapTemplate";

export const metadata: Metadata = {
  title:
    "Water-Resilient Urban Renewal: Baiyun Hub (2025 Graduation Thesis) — StoryMap",
  description:
    "2025 BEng graduation project coupling SWMM stormwater modelling (P=50/100-year) with 5.01 km² urban renewal masterplanning around Guangzhou Baiyun Station.",
};

const CONTENT: StoryMapContent = {
  number: "09",
  year: "2025",
  domain: {
    en: "2025 BEng Graduation Thesis · SCUT",
    zh: "2025 本科毕业设计 · 华南理工",
  },
  title: {
    en: "Water-Resilient Urban Renewal: Guangzhou Baiyun Hub (5.01 km²)",
    zh: "碧涌云枢·织绿新城：广州白云站片区融合水科学的城市更新规划设计",
  },
  subtitle: {
    en: "Embedding SWMM hydrological modelling (P=50 & P=100-year storms) directly into 5.01 km² transit-oriented redevelopment — calibrating impervious surfaces, subcatchment LID measures, and underground retention parks across Xinshi Stream watershed.",
    zh: "在广州新市涌易涝小流域（34 km²）及白云站核心区（5.01 km²）的更新设计中嵌入 SWMM 水文模拟，通过土地不透水率校验、子汇水区 LID 布设及地下雨水调蓄池完成全流程水安全与空间设计耦合。",
  },
  role: {
    en: "Lead Urban Designer & SWMM Modelling Author · SCUT BEng",
    zh: "片区设计主创 & SWMM 水文模拟建模 · 华南理工大学毕设",
  },
  methods:
    "SWMM Hydrological Modelling · LID Spatial Allocation · ArcGIS · Rhino · AutoCAD",
  outcome: {
    en: "5.01 km² Masterplan Verified Under P=50 & P=100-Year Storm Scenarios",
    zh: "完成 P=50 年及 P=100 年暴雨校验的 5.01 km² 白云枢纽控规与城市设计全套成果",
  },
  coverMedia: {
    src: "/images/projects/grad-birdseye.jpg",
    alt: {
      en: "Bird's-eye panoramic urban design rendering from Shijing River through Baiyun Hub to Baiyun Mountain",
      zh: "广州白云站片区自石井河延展至白云山脚的城市更新全区鸟瞰图",
    },
    lightMat: true,
    fit: "contain",
  },
  executiveSummary: {
    heading: {
      en: "Integrating Stormwater Science into High-Density TOD Redevelopment",
      zh: "将 SWMM 雨洪科学直接嵌入高密度枢纽片区更新决策",
    },
    paragraphs: [
      {
        en: "Located in flood-prone southern Baiyun District between Guangzhou Baiyun Station and Shijing River, this 5.01 km² regeneration replaces fragmented urban-village workshops and hardened surfaces with a coupled hydrological-spatial framework.",
        zh: "基地位于广州市白云区南部新市涌流域（34 km² 汇水范围、5.01 km² 核心城市设计区），长期面临内涝频发、蓝绿碎片化及城中村作坊阻碍站城融合的问题。",
      },
      {
        en: "Instead of treating Sponge City measures as post-hoc landscape decoration, SWMM hydrological validation runs in a dual feedback loop with land-use imperviousness changes and LID allocation before locking the final architectural massing.",
        zh: "设计摒弃了“先画总平、后贴海绵图”的传统做法，在前期即建立土地利用与 SWMM 模型的双闭环反馈机制，先行校核下垫面减排与极端暴雨削峰效果，再落位 40 个精细功能地块与地下调蓄绿轴。",
      },
    ],
    stats: [
      {
        value: "5.01 km²",
        label: { en: "Core Baiyun Hub Urban Design Area", zh: "白云枢纽核心城市设计用地规模" },
      },
      {
        value: "P = 50 / 100 yr",
        label: { en: "SWMM Storm Return Periods Tested", zh: "SWMM 模型校验暴雨重现期" },
      },
      {
        value: "40 Blocks",
        label: { en: "Programmed TOD & Eco Plots", zh: "总平面精细落位功能地块数" },
      },
    ],
    sideMedia: {
      src: "/images/projects/grad-masterplan.jpg",
      alt: {
        en: "5.01 sq km Baiyun Hub urban renewal masterplan with 40 programmed blocks",
        zh: "5.01 平方公里白云站片区城市更新详细总平面图",
      },
      caption: {
        en: "Full 5.01 km² masterplan linking Baiyun Station terminals, Shijing River greenways, and 40 indexed blocks.",
        zh: "统筹广州白云站、石井河滨水公园及 40 项地块的片区详细总平面图。",
      },
      lightMat: true,
    },
  },
  chapters: [
    {
      id: "ch1-swmm-hydrology",
      number: "01",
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
              en: "Built a two-loop iterative workflow connecting land-use allocations and SWMM hydrological validation: loop one evaluates impervious surface ratios derived from proposed zoning to test source reduction compliance.",
              zh: "第一重循环由土地用地规划核算下垫面不透水率，直接代入 SWMM 模型检验源头减排是否达标；不达标则反向调整蓝绿用地比。",
            },
            {
              en: "Once land allocations pass source-reduction thresholds, subcatchments guide targeted LID measures, underground storage pools, and embankment retrofits until secondary SWMM runs verify storm peak attenuation.",
              zh: "用地确立后，进一步划定子汇水区并布设雨水花园、植草沟与地下调蓄池，二次代入 SWMM 迭代验证削峰效果，最终锁定城市设计方案。",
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
              zh: "结果显示布设 LID 措施后，白云站东西两侧高密度商务区在百年一遇极端降雨下的节点溢流量（Mltr）、峰值径流强度及管段充满时长均明显改善。",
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
      number: "02",
      title: {
        en: "5.01 km² Baiyun Hub Masterplan & Axis Space Design",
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
              zh: "以三维轴测梳理石井河—广州白云站—萧岗城中村—白云文化广场一线的真实症结：低端村级作坊盘踞、站前慢行失序且东西蓝绿通廊被枢纽高架阻断。",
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
  references: [
    "Wu, K. et al. (2025). Water-Science Coupled Urban Renewal Design for Baiyun Hub & Xinshi Stream Watershed (5.01 km²) — BEng Graduation Design, South China University of Technology (SCUT).",
    "EPA SWMM Hydrological Simulation Scenarios: Baseline Imperviousness & LID Integration Under P=1, 5, 20, 50, 100-Year Return Periods.",
  ],
};

export default function BaiyunWaterUrbanRenewalPage() {
  return <StoryMapTemplate content={CONTENT} />;
}
