"use client";

import { useEffect, useMemo, useReducer, useState } from "react";
import dynamic from "next/dynamic";
import { BottomPlanSheet } from "./components/BottomPlanSheet";
import { PlanningModal } from "./components/PlanningModal";
import { ExecutionSheet } from "./components/ExecutionSheet";
import { InputPanel } from "./components/InputPanel";
import { IntentSummary } from "./components/IntentSummary";
import { PoiDetailPanel } from "./components/PoiDetailPanel";
import { RecommendationPanel } from "./components/RecommendationPanel";
import { RouteTimeline } from "./components/RouteTimeline";
import { TravelSettingsSheet } from "./components/TravelSettingsSheet";
import { defaultInputs } from "./lib/parseIntent";
import { runAgent, runAgentFromParseResult } from "./lib/runAgent";
import { applyParseOverrides } from "./lib/parsers/applyOverrides";
import { applyRoutePrefs } from "./lib/parsers/applyRoutePrefs";
import {
  buildTravelSettingsSummary,
  DEFAULT_TRAVEL_SETTINGS,
  travelSettingsToPreferencePayload,
  type TravelSettings,
} from "./lib/preferenceSummary";
import { buildExecutionPlanLabel, buildSelectedPlanSummary } from "./lib/executionContext";
import { DEMO_DEFAULT_STATE } from "./data/demoScenarios";
import { buildMapPresentation } from "./lib/mapPresentation";
import {
  appFlowReducer,
  initialAppFlowState,
  type AppFlowAction,
  type AppFlowState,
} from "./lib/appFlowMachine";
import { applyTravelSettingsToAgentResult } from "./lib/applyTravelSettingsToPlan";
import type { AgentResult, ParseResult, Poi, ScoredPoi } from "./lib/types";
import "./demo.css";

export type LocalLifeDemoMode = "full" | "preview";

export type LocalLifeDemoAppProps = {
  mode: LocalLifeDemoMode;
};

type PageFlowAction =
  | AppFlowAction
  | { type: "CLEAR_SELECTED_POI" }
  | { type: "SET_SELECTED_POI"; poiId: string };

function pageFlowReducer(state: AppFlowState, action: PageFlowAction): AppFlowState {
  if (action.type === "CLEAR_SELECTED_POI") {
    return { ...state, selectedPoiId: null };
  }
  if (action.type === "SET_SELECTED_POI") {
    return { ...state, selectedPoiId: action.poiId };
  }
  return appFlowReducer(state, action);
}

const STEP_COUNT = 6;
const PLANNING_STEP_MS = 220;
const LeafletPlannerMap = dynamic(
  () => import("./components/LeafletPlannerMap").then((mod) => mod.LeafletPlannerMap),
  { ssr: false },
);

function ScreenBackButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mb-2 flex items-center gap-1 rounded-lg px-1 py-2 text-sm font-bold text-black/62 transition hover:text-black/85"
    >
      <span aria-hidden="true">←</span>
      {label}
    </button>
  );
}

function buildClarifyQuestion(missing: ParseResult["missingFields"], parseResult: ParseResult): string {
  const needsTime = missing.includes("startTime");
  const needsLocation = missing.includes("locationArea");
  const { startTime, locationArea } = parseResult.intent;

  if (needsTime && needsLocation) {
    return "大概几点出发？想去哪个区域附近？";
  }
  if (needsTime) {
    return `记下「${locationArea}」了，大概几点出发？`;
  }
  return `记下 ${startTime} 出发，想去哪个区域附近？`;
}

export function LocalLifeDemoApp({ mode }: LocalLifeDemoAppProps) {
  const isPreview = mode === "preview";
  const rootHeight = isPreview ? "h-[540px]" : "min-h-[560px] h-full";

  const [flowState, dispatchFlow] = useReducer(pageFlowReducer, initialAppFlowState);
  const {
    screen,
    activeSheetTab,
    selectedPlanType,
    selectedFallbackIndex,
    isPlanning,
  } = flowState;
  const selectedPoiId = flowState.selectedPoiId ?? undefined;

  const [goal, setGoal] = useState("");
  const [wechat, setWechat] = useState("");
  const [seed, setSeed] = useState(defaultInputs.seed);
  const [aiPromptText, setAiPromptText] = useState<string | null>(null);
  const [latestParse, setLatestParse] = useState<ParseResult | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [activePois, setActivePois] = useState<Poi[] | undefined>(undefined);
  const [poiSource, setPoiSource] = useState<"osm" | "mock">("mock");
  const [parserSource, setParserSource] = useState<"llm" | "rule" | "llm_stub">("rule");
  const [agentResult, setAgentResult] = useState<AgentResult>(() =>
    runAgent(defaultInputs.goal, defaultInputs.wechat, defaultInputs.seed),
  );
  const [travelSettings, setTravelSettings] = useState<TravelSettings>(DEFAULT_TRAVEL_SETTINGS);
  const [travelSettingsOpen, setTravelSettingsOpen] = useState(false);
  const [planningStep, setPlanningStep] = useState(0);
  const [executionPanelKey, setExecutionPanelKey] = useState(0);
  const [resultSheetPct, setResultSheetPct] = useState(50);
  const [resultSheetDragging, setResultSheetDragging] = useState(false);

  const adjustedAgent = useMemo(
    () => applyTravelSettingsToAgentResult(agentResult, travelSettings),
    [agentResult, travelSettings],
  );

  const result = adjustedAgent;
  const settingImpactSummary = adjustedAgent.planningAdjustment.settingImpactSummary;

  const travelSettingsSummary = useMemo(() => buildTravelSettingsSummary(travelSettings), [travelSettings]);

  const executionPlanLabel = useMemo(
    () => buildExecutionPlanLabel(result.routePlan, selectedPlanType, selectedFallbackIndex),
    [result.routePlan, selectedPlanType, selectedFallbackIndex],
  );

  const selectedPlanSummary = useMemo(
    () =>
      buildSelectedPlanSummary({
        routePlan: result.routePlan,
        selectedPlanType,
        selectedFallbackIndex,
        travelSettings,
      }),
    [result.routePlan, selectedPlanType, selectedFallbackIndex, travelSettings],
  );

  useEffect(() => {
    if (selectedPlanType !== "fallback") return;
    const count = result.routePlan.fallbackPlans?.length ?? 0;
    if (selectedFallbackIndex === null || selectedFallbackIndex < 0 || selectedFallbackIndex >= count) {
      dispatchFlow({ type: "RESTORE_MAIN_PLAN" });
    }
  }, [result.routePlan.fallbackPlans, selectedPlanType, selectedFallbackIndex]);

  function resetDemoState() {
    setGoal("");
    setWechat("");
    setSeed("");
    setAiPromptText(null);
    setLatestParse(null);
    setActivePois(undefined);
    setPoiSource("mock");
    setParserSource("rule");
    setTravelSettings(DEMO_DEFAULT_STATE.travelSettings);
    setActiveStep(0);
    setLoading(false);
    setTravelSettingsOpen(false);
    setPlanningStep(0);
    setResultSheetPct(50);
    setExecutionPanelKey((key) => key + 1);
    setAgentResult(runAgent(defaultInputs.goal, defaultInputs.wechat, defaultInputs.seed));
    dispatchFlow({ type: "RESET_DEMO" });
  }

  function handleSelectFallbackPlan(index: number) {
    const count = result.routePlan.fallbackPlans?.length ?? 0;
    if (index < 0 || index >= count) return;
    dispatchFlow({ type: "SELECT_FALLBACK", index });
  }

  function handleSelectMainPlan() {
    dispatchFlow({ type: "RESTORE_MAIN_PLAN" });
  }

  function applyTravelSettingsToResult(
    parseResult: ParseResult,
    settings: TravelSettings,
    customPois?: Poi[],
  ) {
    const payload = travelSettingsToPreferencePayload(settings);
    const withTime = applyParseOverrides(parseResult, payload.intentPatch);
    const withPrefs = applyRoutePrefs(withTime, payload.routePrefs);
    return runAgentFromParseResult(withPrefs, customPois ?? activePois);
  }

  function openTravelSettings() {
    setTravelSettingsOpen(true);
  }

  function handleTravelSettingsSubmit(nextSettings: TravelSettings) {
    setTravelSettings(nextSettings);
    setTravelSettingsOpen(false);

    if (screen === "result" || screen === "execute" || screen === "details") {
      const payload = travelSettingsToPreferencePayload(nextSettings);
      setAgentResult((prev) => ({
        ...prev,
        parseResult: applyParseOverrides(prev.parseResult, payload.intentPatch),
      }));
      setActiveStep(STEP_COUNT);
      dispatchFlow({ type: "CLEAR_SELECTED_POI" });
      dispatchFlow({ type: "RESTORE_MAIN_PLAN" });
      if (screen === "execute" || screen === "details") {
        dispatchFlow({ type: "OPEN_RESULT" });
      }
    }
  }

  const mapPresentation = useMemo(
    () =>
      buildMapPresentation({
        routePlan: result.routePlan,
        rankedPois: result.rankedPois,
        parseResult: result.parseResult,
        selectedPlanType,
        selectedFallbackIndex,
        selectedPoiId,
        travelSettings,
      }),
    [
      result.routePlan,
      result.rankedPois,
      result.parseResult,
      selectedPlanType,
      selectedFallbackIndex,
      selectedPoiId,
      travelSettings,
    ],
  );

  const mapPois = useMemo(() => mapPresentation.visiblePois, [mapPresentation]);
  const selectedPoi = useMemo(() => {
    if (!selectedPoiId) return undefined;
    return (
      mapPois.find((poi) => poi.id === selectedPoiId) ??
      result.rankedPois.find((poi) => poi.id === selectedPoiId)
    );
  }, [mapPois, result.rankedPois, selectedPoiId]);

  function handleSelectPoi(poi: ScoredPoi) {
    if (screen === "result") {
      dispatchFlow({ type: "SELECT_POI", poiId: poi.id });
      return;
    }
    dispatchFlow({ type: "SET_SELECTED_POI", poiId: poi.id });
  }

  function handleDislikePoi(poi: ScoredPoi) {
    const excluded = new Set(result.parseResult.intent.excludedPoiIds ?? []);
    excluded.add(poi.id);
    const patchedParse: ParseResult = {
      ...result.parseResult,
      intent: {
        ...result.parseResult.intent,
        excludedPoiIds: [...excluded],
      },
    };
    const nextResult = runAgentFromParseResult(patchedParse, activePois);
    setAgentResult(nextResult);
    setActiveStep(STEP_COUNT);
    dispatchFlow({ type: "CLEAR_SELECTED_POI" });
    dispatchFlow({ type: "RESTORE_MAIN_PLAN" });
  }

  function finishPlanning(nextResult: AgentResult) {
    setAgentResult(nextResult);
    setActiveStep(STEP_COUNT);
    setLoading(false);
    dispatchFlow({ type: "PLAN_SUCCEEDED" });
    dispatchFlow({ type: "RESTORE_MAIN_PLAN" });
  }

  function startPlanningAnimation(nextResult: AgentResult) {
    dispatchFlow({ type: "START_PLANNING" });
    setPlanningStep(0);

    let step = 0;
    const tick = () => {
      if (step < 3) {
        step += 1;
        setPlanningStep(step);
        setActiveStep(step + 1);
        window.setTimeout(tick, PLANNING_STEP_MS);
        return;
      }
      window.setTimeout(() => finishPlanning(nextResult), PLANNING_STEP_MS);
    };
    window.setTimeout(tick, PLANNING_STEP_MS);
  }

  async function handleVoiceSubmit(transcript: string, mergeWithPrevious: boolean) {
    const combinedGoal =
      mergeWithPrevious && goal.trim() ? `${goal.trim()}，${transcript.trim()}` : transcript.trim();
    setGoal(combinedGoal);
    setLoading(true);
    setActiveStep(1);

    let parsed: ParseResult = runAgent(combinedGoal, wechat, seed).parseResult;
    let customClarify: string | null = null;
    let resolvedPois: Poi[] | undefined = undefined;
    let resolvedPoiSource: "osm" | "mock" = "mock";
    let resolvedParserSource: "llm" | "rule" | "llm_stub" = parsed.source;

    try {
      const res = await fetch("/api/local-life-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: combinedGoal }),
      });

      if (res.ok) {
        const data = (await res.json()) as {
          parseResult?: ParseResult;
          clarifyQuestion?: string | null;
          pois?: Poi[] | null;
          poiSource?: "osm" | "mock" | "none";
          parserSource?: "llm" | "rule" | "llm_stub";
        };
        if (data.parseResult) parsed = data.parseResult;
        if (data.clarifyQuestion) customClarify = data.clarifyQuestion;
        if (Array.isArray(data.pois) && data.pois.length >= 3) {
          resolvedPois = data.pois;
        }
        if (data.poiSource === "osm" && resolvedPois) {
          resolvedPoiSource = "osm";
        }
        if (data.parserSource) {
          resolvedParserSource = data.parserSource;
        }
      }
    } catch {
      /* seamless local rule fallback */
    }

    setLatestParse(parsed);
    setParserSource(resolvedParserSource);

    if (parsed.missingFields.length > 0) {
      setLoading(false);
      setAiPromptText(customClarify || buildClarifyQuestion(parsed.missingFields, parsed));
      return;
    }

    setActivePois(resolvedPois);
    setPoiSource(resolvedPoiSource);

    const syncedSettings: TravelSettings = {
      ...travelSettings,
      startTime: parsed.intent.startTime ?? travelSettings.startTime,
      partySize: parsed.intent.partySize ?? travelSettings.partySize,
      budget: parsed.intent.budgetPerPerson ?? travelSettings.budget,
      maxCommute: parsed.intent.maxCommuteMinutes ?? travelSettings.maxCommute,
    };
    setTravelSettings(syncedSettings);
    setAiPromptText(null);

    dispatchFlow({ type: "CLEAR_SELECTED_POI" });
    dispatchFlow({ type: "RESTORE_MAIN_PLAN" });

    const nextResult = applyTravelSettingsToResult(parsed, syncedSettings, resolvedPois);
    startPlanningAnimation(nextResult);
  }

  return (
    <div
      className={`local-life-demo relative min-h-0 w-full overflow-hidden bg-white ${rootHeight}`}
      data-demo-mode={mode}
    >
      <div className="relative h-full min-h-0 overflow-hidden">
        {screen === "input" ? (
          <div data-testid="home-screen" className="relative h-full min-h-0 w-full overflow-hidden bg-white">
            <InputPanel
              loading={loading}
              aiPromptText={aiPromptText}
              missingFields={latestParse?.missingFields ?? []}
              onResetDemo={resetDemoState}
              onVoiceSubmit={handleVoiceSubmit}
            />
          </div>
        ) : null}

        {screen === "result" || screen === "execute" ? (
          <div data-testid="result-screen" className="relative flex h-full flex-col overflow-hidden bg-white">
            <header className="relative z-30 flex shrink-0 items-center gap-2 border-b border-black/5 bg-white/95 px-3 py-2.5 backdrop-blur-sm">
              <button
                type="button"
                onClick={() => dispatchFlow({ type: "BACK_TO_INPUT" })}
                className="rounded-lg px-1 py-1 text-sm font-bold text-black/62 transition hover:text-black/85"
              >
                ← 返回
              </button>
              <h1 className="min-w-0 flex-1 truncate text-sm font-extrabold text-meituan-ink">你的路线已就绪</h1>
              {parserSource === "llm" || poiSource === "osm" ? (
                <span className="shrink-0 rounded-full bg-black/[0.05] px-2 py-0.5 text-[10px] font-semibold text-black/55">
                  {parserSource === "llm" ? "GLM-4" : "Rule"} · {poiSource === "osm" ? "OSM 实景点位" : "示范点位"}
                </span>
              ) : null}
            </header>

            <div className="relative min-h-0 flex-1">
              <div className="absolute inset-0 z-0 pb-16 [&_.leaflet-bottom]:!z-[1] [&_.leaflet-control-attribution]:!z-[1] [&_.leaflet-pane]:!z-[1] [&_.leaflet-top]:!z-[1]">
                <LeafletPlannerMap
                  variant="hero"
                  className="h-full w-full"
                  pois={mapPois}
                  selectedPoiId={selectedPoiId}
                  onSelectPoi={handleSelectPoi}
                  mapPresentation={mapPresentation}
                  selectedPlanType={selectedPlanType}
                />
              </div>

              <div
                style={{ height: `${resultSheetPct}%` }}
                className={`pointer-events-auto absolute inset-x-0 bottom-0 z-[9999] flex min-h-0 flex-col overflow-hidden ${
                  resultSheetDragging ? "" : "transition-[height] duration-300 ease-out"
                }`}
              >
                <BottomPlanSheet
                  routePlan={result.routePlan}
                  rankedPois={result.rankedPois}
                  parseResult={result.parseResult}
                  selectedPoi={selectedPoi}
                  activeTab={activeSheetTab}
                  onTabChange={(tab) => dispatchFlow({ type: "SET_SHEET_TAB", tab })}
                  selectedPlanType={selectedPlanType}
                  selectedFallbackIndex={selectedFallbackIndex}
                  onSelectMainPlan={handleSelectMainPlan}
                  onSelectFallbackPlan={handleSelectFallbackPlan}
                  onConfirmExecute={() => {
                    setExecutionPanelKey((key) => key + 1);
                    dispatchFlow({ type: "OPEN_EXECUTE" });
                  }}
                  travelSettings={travelSettings}
                  travelSettingsSummary={travelSettingsSummary}
                  settingImpactSummary={settingImpactSummary}
                  onOpenTravelSettings={openTravelSettings}
                  sheetHeightPct={resultSheetPct}
                  onSheetHeightChange={setResultSheetPct}
                  onSheetDraggingChange={setResultSheetDragging}
                />
              </div>
            </div>

            <ExecutionSheet
              key={executionPanelKey}
              open={screen === "execute"}
              onClose={() => dispatchFlow({ type: "OPEN_RESULT" })}
              routePlan={result.routePlan}
              intent={result.parseResult.intent}
              selectedPlanType={selectedPlanType}
              selectedFallbackIndex={selectedFallbackIndex}
              travelSettings={travelSettings}
              currentPlanLabel={executionPlanLabel}
              selectedPlanSummary={selectedPlanSummary}
              onViewFinalPlan={() => dispatchFlow({ type: "OPEN_RESULT" })}
            />
          </div>
        ) : null}

        {screen === "details" ? (
          <div className="h-full space-y-3 overflow-y-auto px-3 pb-5 pt-3">
            <ScreenBackButton label="返回主方案" onClick={() => dispatchFlow({ type: "OPEN_RESULT" })} />
            <LeafletPlannerMap
              pois={mapPois}
              selectedPoiId={selectedPoiId}
              onSelectPoi={handleSelectPoi}
              mapPresentation={mapPresentation}
              selectedPlanType={selectedPlanType}
            />
            <RouteTimeline
              routePlan={result.routePlan}
              parseResult={result.parseResult}
              selectedPlanType={selectedPlanType}
              selectedFallbackIndex={selectedFallbackIndex}
            />
            {selectedPoi ? (
              <PoiDetailPanel
                poi={selectedPoi}
                onClose={() => dispatchFlow({ type: "CLEAR_SELECTED_POI" })}
                onDislike={handleDislikePoi}
              />
            ) : null}
            <RecommendationPanel
              pois={result.rankedPois}
              parseResult={result.parseResult}
              selectedPoiId={selectedPoiId}
              onSelectPoi={handleSelectPoi}
            />
            <div className="opacity-80">
              <IntentSummary parseResult={result.parseResult} />
            </div>
          </div>
        ) : null}

        <TravelSettingsSheet
          open={travelSettingsOpen}
          value={travelSettings}
          onClose={() => setTravelSettingsOpen(false)}
          onSubmit={handleTravelSettingsSubmit}
        />
        <PlanningModal open={isPlanning} step={planningStep} />
      </div>
    </div>
  );
}
