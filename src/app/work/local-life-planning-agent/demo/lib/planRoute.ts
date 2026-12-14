import type { ExecutionAction, Intent, ItineraryPlan, RoutePlan, RouteSlot, RouteStep, ScoredPoi } from "./types";

function pad2(value: number) {
  return String(value).padStart(2, "0");
}

function toMinutes(time: string) {
  const [h, m] = time.split(":").map((part) => Number(part));
  if (!Number.isFinite(h) || !Number.isFinite(m)) return 0;
  return h * 60 + m;
}

function toTime(minutes: number) {
  const value = ((minutes % (24 * 60)) + 24 * 60) % (24 * 60);
  return `${pad2(Math.floor(value / 60))}:${pad2(value % 60)}`;
}

function buildRationaleNotes(params: { slotType: RouteSlot["slotType"]; poi?: ScoredPoi; intent: Intent; queueLimit: number }) {
  const notes: string[] = [];
  const poi = params.poi;
  const intent = params.intent;
  const dims = intent.semantic?.dims;
  if (!poi) return notes;

  notes.push(`通勤 ${poi.routeEtaMinutes} 分钟（≤${intent.maxCommuteMinutes ?? 30}）`);
  if (poi.queueMinutes <= params.queueLimit) notes.push("排队可控");
  if (poi.reservationAvailable && poi.category === "restaurant") notes.push("支持订位");
  if (intent.preferLightDinner && (poi.sceneTags.includes("清淡") || poi.sceneTags.includes("轻食"))) notes.push("更符合清淡偏好");
  if (intent.needTags.includes("亲子") && (poi.category === "mall" || poi.sceneTags.includes("亲子"))) notes.push("更适合亲子同行");

  if (dims) {
    if (dims.quietPreference > 0.6 && poi.sceneTags.includes("安静")) notes.push("符合偏安静画像");
    if (dims.indoorPreference > 0.6 && (poi.category === "mall" || poi.sceneTags.includes("室内"))) notes.push("符合偏室内画像");
    if (dims.activityFirst > 0.55 && (params.slotType === "activity" || params.slotType === "extra")) notes.push("符合活动优先画像");
    if (dims.activityFirst <= 0.55 && params.slotType === "food") notes.push("符合吃饭优先画像");
  }

  return notes.slice(0, 4);
}

function buildSlot(params: {
  slotType: RouteSlot["slotType"];
  poi?: ScoredPoi;
  intent: Intent;
  startTime: string;
  durationMinutes: number;
  rationaleNotes?: string[];
  riskNotes?: string[];
}): { slot: RouteSlot; endTime: string } {
  const baseEta = params.poi?.routeEtaMinutes ?? 0;
  const transport = params.intent.routePrefs?.transport ?? "transit";
  const etaMultiplier = transport === "driving" ? 0.82 : transport === "walking" ? 1.6 : 1;
  const etaMinutes = Math.max(0, Math.round(baseEta * etaMultiplier));
  const waitMinutes = params.poi?.queueMinutes ?? 0;
  const endTime = toTime(toMinutes(params.startTime) + etaMinutes + waitMinutes + params.durationMinutes);

  return {
    slot: {
      slotType: params.slotType,
      poi: params.poi,
      startTime: params.startTime,
      endTime,
      etaMinutes,
      waitMinutes,
      rationaleNotes: params.rationaleNotes ?? [],
      riskNotes: params.riskNotes ?? [],
    },
    endTime,
  };
}

function buildStepsFromSlots(slots: RouteSlot[]): RouteStep[] {
  const steps: RouteStep[] = [];
  if (!slots.length) return steps;

  const first = slots[0];
  steps.push({
    time: first.startTime,
    title: "从当前位置出发",
    detail: first.poi ? `前往 ${first.poi.name}，预计通勤 ${first.etaMinutes} 分钟` : "等待推荐点位",
    poiId: first.poi?.id,
  });

  slots.forEach((slot) => {
    const title = slot.slotType === "activity" ? "活动" : slot.slotType === "food" ? "用餐" : "加餐/散步";
    const poiLabel = slot.poi ? `${slot.poi.name}` : "推荐点位";
    const riskText = slot.riskNotes.length ? `（风险：${slot.riskNotes.slice(0, 2).join(" / ")}）` : "";
    steps.push({
      time: `${slot.startTime}-${slot.endTime}`,
      title: `${title}：${poiLabel}`,
      detail: slot.poi
        ? `ETA ${slot.etaMinutes} 分钟，等待 ${slot.waitMinutes} 分钟，人均 ${slot.poi.pricePerPerson} 元${riskText}`
        : `待补充点位${riskText}`,
      poiId: slot.poi?.id,
    });
  });

  return steps;
}

function sumSlots(slots: RouteSlot[]) {
  return slots.reduce(
    (acc, slot) => {
      acc.totalCommuteMinutes += slot.etaMinutes;
      acc.totalWaitMinutes += slot.waitMinutes;
      if (slot.poi) acc.totalBudget += slot.poi.pricePerPerson;
      return acc;
    },
    { totalCommuteMinutes: 0, totalWaitMinutes: 0, totalBudget: 0 },
  );
}

export function resolveItineraryNeeds(intent: Intent) {
  const cats: Intent["desiredCategories"] = intent.desiredCategories?.length
    ? intent.desiredCategories
    : ["activity", "restaurant"];
  const nonFoodCats: Intent["desiredCategories"] = cats.filter(
    (cat) => cat === "cafe" || cat === "activity" || cat === "mall",
  );
  const wantsFood = cats.includes("restaurant");
  const wantsNonFood = nonFoodCats.length > 0 || !wantsFood;
  const wantsExtra =
    wantsNonFood &&
    wantsFood &&
    (nonFoodCats.length >= 2 || cats.length >= 3 || /散步|续摊|顺便逛|再去|然后逛/.test(intent.rawGoal ?? ""));

  return {
    wantsNonFood,
    wantsFood,
    wantsExtra,
    preferCafeFirst: intent.preferQuiet || cats.includes("cafe"),
    preferredExtraCategories: nonFoodCats.slice(1),
  };
}

export function planRoute(rankedPois: ScoredPoi[], intent: Intent): RoutePlan {
  const startTime = intent.startTime ?? intent.timeWindow.start;
  const durationMinutes = intent.durationMinutes ?? 300;
  const maxCommuteMinutes = intent.maxCommuteMinutes ?? 30;
  const partySize = intent.partySize ?? 2;
  const dims = intent.semantic?.dims;
  const derivedQueueLimit = Math.round(10 + (dims?.queueTolerance ?? 0.5) * 30);
  const queueLimit = intent.avoidTags.includes("排队长") ? Math.min(15, derivedQueueLimit) : derivedQueueLimit;
  const needKidFriendly = intent.needTags.includes("亲子") || /孩子|儿童|亲子/.test(`${intent.rawGoal} ${intent.wechatConstraint}`);
  const goal = intent.routePrefs?.goal ?? "time";
  const customGoal = intent.routePrefs?.customGoal ?? "";
  const normalizedGoal =
    goal !== "custom"
      ? goal
      : /省钱|便宜|预算|人均|优惠/.test(customGoal)
        ? "cost"
        : /距离|就近|少走|不折返|绕路/.test(customGoal)
          ? "distance"
          : "time";

  const eligible = rankedPois.filter((poi) => poi.openNow && poi.routeEtaMinutes <= maxCommuteMinutes);
  const objectiveScore = (poi: ScoredPoi) => {
    if (normalizedGoal === "distance") return poi.distanceMeters;
    if (normalizedGoal === "cost") return poi.pricePerPerson * 10 + poi.queueMinutes;
    return poi.routeEtaMinutes * 3 + poi.queueMinutes * 2;
  };

  const needs = resolveItineraryNeeds(intent);
  const activityCandidates = eligible
    .filter((poi) => poi.category === "activity" || poi.category === "mall" || poi.category === "cafe")
    .sort((a, b) => {
      if (needs.preferCafeFirst) {
        const aIsCafe = a.category === "cafe" ? 0 : 1;
        const bIsCafe = b.category === "cafe" ? 0 : 1;
        if (aIsCafe !== bIsCafe) return aIsCafe - bIsCafe;
      }
      return objectiveScore(a) - objectiveScore(b);
    });
  const restaurantCandidates = eligible
    .filter((poi) => poi.category === "restaurant")
    .sort((a, b) => objectiveScore(a) - objectiveScore(b));

  const activity = needs.wantsNonFood ? activityCandidates[0] : undefined;
  const fallbackActivity = activityCandidates.find((poi) => poi.id !== activity?.id);

  const restaurant = needs.wantsFood
    ? restaurantCandidates.find((poi) => {
        if (partySize >= 4) return poi.reservationAvailable;
        if (poi.queueMinutes > queueLimit) return false;
        if (intent.preferLightDinner) {
          return poi.sceneTags.includes("清淡") || poi.sceneTags.includes("轻食") || poi.name.toLowerCase().includes("green");
        }
        return true;
      }) ?? restaurantCandidates[0]
    : undefined;

  const fallbackRestaurant = needs.wantsFood
    ? restaurantCandidates.find((poi) => poi.id !== restaurant?.id)
    : undefined;

  const extraPoi = needs.wantsExtra
    ? activityCandidates.find(
        (poi) =>
          poi.id !== activity?.id &&
          (needs.preferredExtraCategories.length === 0 ||
            needs.preferredExtraCategories.includes(poi.category)),
      ) ?? fallbackActivity
    : undefined;

  const activityRisk: string[] = [];
  if (activity && activity.queueMinutes > queueLimit) activityRisk.push(`排队可能超过 ${queueLimit} 分钟`);
  if (needKidFriendly && activity && activity.category === "activity" && activity.riskTags.includes("不可用")) activityRisk.push("亲子可用性存在风险");

  const restaurantRisk: string[] = [];
  if (restaurant && restaurant.queueMinutes > queueLimit) restaurantRisk.push(`排队可能超过 ${queueLimit} 分钟`);
  if (partySize >= 4 && restaurant && !restaurant.reservationAvailable) restaurantRisk.push("多人位不支持订位");
  if (intent.preferLightDinner && restaurant && !restaurant.sceneTags.includes("清淡") && !restaurant.sceneTags.includes("轻食")) restaurantRisk.push("未发现明显清淡/轻食信号");

  const activityDuration = needs.wantsFood
    ? Math.min(150, Math.max(90, Math.round(durationMinutes * 0.4)))
    : Math.min(150, Math.max(60, durationMinutes));
  const foodDuration = 75;
  const extraDuration = needs.wantsExtra && extraPoi ? Math.max(0, durationMinutes - activityDuration - foodDuration) : 0;

  const slotA = activity
    ? buildSlot({
        slotType: "activity",
        poi: activity,
        intent,
        startTime,
        durationMinutes: activityDuration,
        rationaleNotes: buildRationaleNotes({ slotType: "activity", poi: activity, intent, queueLimit }),
        riskNotes: activityRisk,
      })
    : null;
  const slotB = restaurant
    ? buildSlot({
        slotType: "food",
        poi: restaurant,
        intent,
        startTime: slotA ? slotA.endTime : startTime,
        durationMinutes: foodDuration,
        rationaleNotes: buildRationaleNotes({ slotType: "food", poi: restaurant, intent, queueLimit }),
        riskNotes: restaurantRisk,
      })
    : null;

  const slots: RouteSlot[] = [];
  if (slotA) slots.push(slotA.slot);
  if (slotB) slots.push(slotB.slot);
  if (extraPoi && extraDuration >= 45 && slotB) {
    const extra = buildSlot({
      slotType: "extra",
      poi: extraPoi,
      intent,
      startTime: slotB.endTime,
      durationMinutes: Math.min(90, extraDuration),
      rationaleNotes: buildRationaleNotes({ slotType: "extra", poi: extraPoi, intent, queueLimit }),
    });
    slots.push(extra.slot);
  }

  const totals = sumSlots(slots);
  const totalBudget = totals.totalBudget * partySize;
  const totalWaitMinutes = totals.totalWaitMinutes;
  const totalCommuteMinutes = totals.totalCommuteMinutes;

  const fitsTimeWindow = totalWaitMinutes <= queueLimit + 10 && totalCommuteMinutes <= maxCommuteMinutes * Math.max(1, slots.length);
  const steps = buildStepsFromSlots(slots);

  const mainPlan: ItineraryPlan = {
    id: "main",
    title: "主方案",
    slots,
    steps,
    totalMinutes: durationMinutes + totalWaitMinutes,
    totalBudget,
    totalWaitMinutes,
    totalCommuteMinutes,
  };

  const fallbackPlans: ItineraryPlan[] = [];
  if (slotB && fallbackRestaurant && restaurant && fallbackRestaurant.id !== restaurant.id) {
    const fbB = buildSlot({
      slotType: "food",
      poi: fallbackRestaurant,
      intent,
      startTime: slotA ? slotA.endTime : startTime,
      durationMinutes: foodDuration,
      rationaleNotes: buildRationaleNotes({ slotType: "food", poi: fallbackRestaurant, intent, queueLimit }),
      riskNotes: ["主餐厅不可订/排队过长时切换"],
    });
    const fbSlots: RouteSlot[] = slotA ? [slotA.slot, fbB.slot] : [fbB.slot];
    if (extraPoi && extraDuration >= 45) {
      const extra = buildSlot({
        slotType: "extra",
        poi: extraPoi,
        intent,
        startTime: fbB.endTime,
        durationMinutes: Math.min(90, extraDuration),
        rationaleNotes: buildRationaleNotes({ slotType: "extra", poi: extraPoi, intent, queueLimit }),
      });
      fbSlots.push(extra.slot);
    }
    const fbTotals = sumSlots(fbSlots);
    fallbackPlans.push({
      id: "fallback-restaurant",
      title: "备选：替换餐厅",
      trigger: "订位失败 / 排队超阈值 / 超预算 / 不符合饮食偏好",
      diffFromMain: {
        deltaBudget: fbTotals.totalBudget * partySize - mainPlan.totalBudget,
        deltaWaitMinutes: fbTotals.totalWaitMinutes - mainPlan.totalWaitMinutes,
        deltaCommuteMinutes: fbTotals.totalCommuteMinutes - mainPlan.totalCommuteMinutes,
      },
      slots: fbSlots,
      steps: buildStepsFromSlots(fbSlots),
      totalMinutes: durationMinutes + fbTotals.totalWaitMinutes,
      totalBudget: fbTotals.totalBudget * partySize,
      totalWaitMinutes: fbTotals.totalWaitMinutes,
      totalCommuteMinutes: fbTotals.totalCommuteMinutes,
    });
  }

  if (slotA && fallbackActivity && activity && fallbackActivity.id !== activity.id) {
    const fbA = buildSlot({
      slotType: "activity",
      poi: fallbackActivity,
      intent,
      startTime,
      durationMinutes: activityDuration,
      rationaleNotes: buildRationaleNotes({ slotType: "activity", poi: fallbackActivity, intent, queueLimit }),
      riskNotes: ["主选点位排队或满座时可替换"],
    });
    const fbSlots: RouteSlot[] = slotB ? [fbA.slot, slotB.slot] : [fbA.slot];
    if (extraPoi && extraDuration >= 45 && slotB) {
      const altExtra = extraPoi.id === fallbackActivity.id ? activity : extraPoi;
      const extra = buildSlot({
        slotType: "extra",
        poi: altExtra,
        intent,
        startTime: slotB.endTime,
        durationMinutes: Math.min(90, extraDuration),
        rationaleNotes: buildRationaleNotes({ slotType: "extra", poi: altExtra, intent, queueLimit }),
      });
      fbSlots.push(extra.slot);
    }
    const fbTotals = sumSlots(fbSlots);
    fallbackPlans.push({
      id: "fallback-activity",
      title: needs.preferCafeFirst && activity.category === "cafe" ? "备选：替换咖啡店" : "备选：替换去处",
      trigger: "主选关闭 / 排队超阈值 / 换个同区去处",
      diffFromMain: {
        deltaBudget: fbTotals.totalBudget * partySize - mainPlan.totalBudget,
        deltaWaitMinutes: fbTotals.totalWaitMinutes - mainPlan.totalWaitMinutes,
        deltaCommuteMinutes: fbTotals.totalCommuteMinutes - mainPlan.totalCommuteMinutes,
      },
      slots: fbSlots,
      steps: buildStepsFromSlots(fbSlots),
      totalMinutes: durationMinutes + fbTotals.totalWaitMinutes,
      totalBudget: fbTotals.totalBudget * partySize,
      totalWaitMinutes: fbTotals.totalWaitMinutes,
      totalCommuteMinutes: fbTotals.totalCommuteMinutes,
    });
  }

  return {
    activity,
    fallbackActivity,
    restaurant,
    fallbackRestaurant,
    totalMinutes: mainPlan.totalMinutes,
    totalBudget: mainPlan.totalBudget,
    totalWaitMinutes: mainPlan.totalWaitMinutes,
    fitsTimeWindow,
    steps: mainPlan.steps,
    mainPlan,
    fallbackPlans,
  };
}

export function generateExecutionActions(routePlan: RoutePlan): ExecutionAction[] {
  return [
    { id: "activity", label: routePlan.activity ? `预约/核销 ${routePlan.activity.name}` : "预约活动" },
    { id: "reserve", label: routePlan.restaurant ? `预订 ${routePlan.restaurant.name}` : "预订餐厅" },
    { id: "order", label: "锁定套餐/券" },
    { id: "share", label: "生成转发文案" },
  ];
}
