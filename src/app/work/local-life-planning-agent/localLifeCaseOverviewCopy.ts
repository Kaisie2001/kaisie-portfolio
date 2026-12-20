import type { Lang } from "@/lib/portfolioCopy";

export type LocalLifeCaseOverviewTabId = "snapshot" | "productFlow" | "agentLogic";

export type LocalLifeCaseOverviewTab = {
  id: LocalLifeCaseOverviewTabId;
  tabLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: readonly [string, string, string, string];
};

export const LOCAL_LIFE_CASE_OVERVIEW_LABEL: Record<Lang, string> = {
  en: "Case Overview",
  zh: "案例概览",
};

export const LOCAL_LIFE_CASE_OVERVIEW_TABS: Record<
  Lang,
  LocalLifeCaseOverviewTab[]
> = {
  en: [
    {
      id: "snapshot",
      tabLabel: "Snapshot",
      eyebrow: "Snapshot",
      title: "From search results to a multi-stop itinerary",
      subtitle:
        "The agent weighs your preferences and travel time when choosing stops and putting them in order. If the estimated wait is too long, you can compare alternatives.",
      items: [
        "Input · Voice or text",
        "Clarify · Missing time or area",
        "Output · Main plan + fallback plans",
        "Execution · Booking / ordering / sharing simulation",
      ],
    },
    {
      id: "productFlow",
      tabLabel: "Product Flow",
      eyebrow: "Product Flow",
      title: "How the product experience works",
      subtitle:
        "Review the stops on a timeline, adjust your preferences and try a simulated booking.",
      items: [
        "Voice-first prompt",
        "Follow-up questions",
        "Route timeline",
        "Simulate booking",
      ],
    },
    {
      id: "agentLogic",
      tabLabel: "Agent Logic",
      eyebrow: "Agent Logic",
      title: "How the agent builds the plan",
      subtitle:
        "Rules extract trip details, with help from GLM when available. The agent looks up places on OpenStreetMap and falls back to sample data if it finds too few. Local rules rank stops and build the itinerary.",
      items: [
        "Parse intent",
        "Score POIs",
        "Assemble route",
        "Simulate execution",
      ],
    },
  ],
  zh: [
    {
      id: "snapshot",
      tabLabel: "概览",
      eyebrow: "项目概览",
      title: "从搜索地点到规划多站行程",
      subtitle:
        "Agent 根据出行偏好和路上耗时等因素筛选地点、安排先后顺序。遇到预计排队太久的餐厅，还可以对比备选方案。",
      items: [
        "输入 · 语音或文字",
        "反问 · 仅追问缺失的时间/地点",
        "输出 · 主方案 + 备选方案",
        "执行 · 订位 / 下单 / 分享模拟",
      ],
    },
    {
      id: "productFlow",
      tabLabel: "产品流程",
      eyebrow: "产品流程",
      title: "产品体验如何运转",
      subtitle: "在时间轴上查看每一站，调整出行偏好，再体验模拟订位。",
      items: ["语音直接提需求", "补充时间或地点", "路线时间轴", "模拟订位"],
    },
    {
      id: "agentLogic",
      tabLabel: "Agent 逻辑",
      eyebrow: "Agent 逻辑",
      title: "Agent 如何生成方案",
      subtitle:
        "先用规则提取出行需求，智谱 GLM 可用时再补充解析。通过 OpenStreetMap 检索地点，结果不足时使用示例点位。地点打分和行程编排由本地规则完成。",
      items: ["解析意图", "POI 打分", "组合路线", "模拟执行"],
    },
  ],
};
