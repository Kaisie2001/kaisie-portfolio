import type { Lang } from "@/lib/portfolioCopy";

type DemoStep = {
  title: string;
  description: string;
};

export const LOCAL_LIFE_DEMO_TITLE: Record<Lang, string> = {
  en: "What to try in the demo",
  zh: "Demo 中可以体验什么",
};

export const LOCAL_LIFE_INTERACTIVE_DEMO_TITLE: Record<Lang, string> = {
  en: "Interactive Demo Preview",
  zh: "交互 Demo 预览",
};

export const LOCAL_LIFE_INTERACTIVE_DEMO_COPY: Record<Lang, string> = {
  en: "Try asking in Mandarin by voice or text, or tap “示例试说” for a sample. Leave out the time or area to see how the agent follows up.",
  zh: "点击麦克风说出计划，也可以打字或点“示例试说”。试着先不说时间或地点，看看 Agent 会怎么追问。",
};

export const LOCAL_LIFE_INTERACTIVE_DEMO_CTA: Record<Lang, string> = {
  en: "Open full prototype",
  zh: "打开完整原型",
};

export const LOCAL_LIFE_DEMO_STEPS: Record<Lang, DemoStep[]> = {
  en: [
    {
      title: "Speak, type or try a sample",
      description:
        "Supported browsers use the Web Speech API to recognize Mandarin. If the microphone is unavailable, type your request or try the sample transcript.",
    },
    {
      title: "Fill in the missing details",
      description:
        "If the departure time or area is missing, the agent asks for it. It combines your reply with the original request before planning.",
    },
    {
      title: "Review the generated route",
      description:
        "Follow the stops on the map and check estimated travel times on the timeline. The lines show visit order only, without turn-by-turn directions.",
    },
    {
      title: "Open POI details & compare fallbacks",
      description:
        "See why each stop was chosen and compare alternatives. Ratings, prices, wait times, opening status and reservation availability are simulated, even for places found on OpenStreetMap.",
    },
    {
      title: "Simulate booking & execution",
      description:
        "Simulate a booking, joining a waitlist or placing an order. You can copy the itinerary to share it yourself. The demo sends nothing to merchants or friends.",
    },
  ],
  zh: [
    {
      title: "语音、文字与示例输入",
      description: "支持语音识别的浏览器通过 Web Speech API 识别普通话。麦克风不可用时，可以打字或用预设文本体验对话。",
    },
    {
      title: "补充时间或地点",
      description: "如果缺少出发时间或活动区域，Agent 会追问，并结合你的回答和最初的需求安排行程。",
    },
    {
      title: "地图路线与时间轴生成",
      description: "对照地图和时间轴查看各站顺序与预计耗时。站点间的连线仅作示意，不提供逐路段导航。",
    },
    {
      title: "查看 POI 依据与备选兜底",
      description: "查看各站的入选理由，切换备选方案。即使地点来自 OpenStreetMap，评分、价格、排队时长、营业和可订状态也都是模拟数据。",
    },
    {
      title: "模拟执行订位与分享",
      description: "体验模拟订位、取号和下单，生成可复制的行程文案。原型不会向商家提交订单，也不会自动发消息给同行人。",
    },
  ],
};
