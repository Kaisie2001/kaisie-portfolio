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
  en: "Voice-first AI right on launch — tap the mic to speak your plan. If time or location is missing, the AI follows up naturally so you can reply by voice and jump straight into the route map.",
  zh: "打开即进入语音 AI 对话——无需手动填表，点击麦克风说出你想怎么安排；若漏掉时间或地点，AI 会语音反问，再次语音回复即可直出完整行程路线。",
};

export const LOCAL_LIFE_INTERACTIVE_DEMO_CTA: Record<Lang, string> = {
  en: "Open full prototype",
  zh: "打开完整原型",
};

export const LOCAL_LIFE_DEMO_STEPS: Record<Lang, DemoStep[]> = {
  en: [
    {
      title: "Speak directly — zero form filling",
      description:
        "Launch straight into a voice-first AI stage. Describe where you want to go, preferences, or constraints in natural speech (with live Web Speech API or one-tap voice stream demos).",
    },
    {
      title: "Conversational follow-up on missing slots",
      description:
        "If critical details like departure time or neighborhood are omitted, the AI asks a concise follow-up question instead of showing a form—answer by voice to merge constraints seamlessly.",
    },
    {
      title: "Review the generated route",
      description:
        "See how the agent turns spoken constraints into a sequence of activity, dining, and follow-up stops plotted on the live street map.",
    },
    {
      title: "Open POI details & compare fallbacks",
      description:
        "Inspect why each stop was selected and switch to backup plans if queues rise or reservations are tight.",
    },
    {
      title: "Simulate booking & execution",
      description:
        "Preview reservation, ordering, ticketing, and sharing actions inside the itinerary flow.",
    },
  ],
  zh: [
    {
      title: "打开即语音对话，告别繁琐输入",
      description: "进入页面直接进入免表单语音 AI 助手，按住说话即可口述想法与忌口偏好，无需任何手动文字输入（支持浏览器实时语音识别或一键模拟语音流）。",
    },
    {
      title: "关键信息缺失时 AI 语音反问",
      description: "如果未提及出发时间或活动地点/商圈，AI 会像对话伙伴一样自然反问关键缺口，再次通过语音简短补充即可自动融合上下文并开始规划。",
    },
    {
      title: "地图路线与时间轴生成",
      description: "观察 Agent 如何将口述诉求转化为串联活动、餐饮与休息节点的沿街可成行路线。",
    },
    {
      title: "查看 POI 依据与备选兜底",
      description: "点击地图点位或卡片了解入选理由，并可在排队较长或订位受限时一键切换备选方案。",
    },
    {
      title: "模拟执行订位与分享",
      description: "在行程流内预览订座、取号、优惠券核销与同行分享动作。",
    },
  ],
};
