import type { Lang } from "@/lib/portfolioCopy";

export const LOCAL_LIFE_PROJECT_TITLE: Record<Lang, string> = {
  en: "Local-Life Multi-Stop Planning Agent",
  zh: "本地生活多站点规划 Agent",
};

export const LOCAL_LIFE_PROJECT_SUBTITLE: Record<Lang, string> = {
  en: "A teammate and I built the first prototype for the Meituan AI Hackathon. We explored how to turn a request like “coffee, then dinner nearby” into a single itinerary.",
  zh: "我和一位队友在美团 AI 黑客松期间完成了最初的原型。我们从本地生活场景出发，尝试把“先喝杯咖啡，再在附近吃晚饭”这样的需求串成一趟行程。",
};

export const LOCAL_LIFE_PROJECT_META = {
  title: "Local-Life Multi-Stop Planning Agent",
  description:
    "A two-person project for the Meituan AI Hackathon. Plan a multi-stop outing by voice or text, compare alternatives and simulate a booking.",
} as const;

export const LOCAL_LIFE_PROJECT_EYEBROW: Record<Lang, string> = {
  en: "Hackathon prototype · Meituan local-life",
  zh: "黑客松原型 · 美团本地生活",
};

export const LOCAL_LIFE_EXAMPLE_GOAL: Record<Lang, string> = {
  en: "Plan a Saturday afternoon with friends: photogenic, not too expensive, dinner included.",
  zh: "周六下午和朋友出门，想拍照、别太贵，还要吃晚饭。",
};
