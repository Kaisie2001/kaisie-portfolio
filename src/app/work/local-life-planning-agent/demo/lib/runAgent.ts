import type { AgentResult, ParseResult, Poi } from "./types";
import { mockPois } from "../data/mockPois";
import { parseInput } from "./parseIntent";
import { generateExecutionActions, planRoute } from "./planRoute";
import { scorePoi, sortByGoability } from "./scorePoi";

export function runAgentFromParseResult(parseResult: ParseResult, customPois?: Poi[]): AgentResult {
  const intent = parseResult.intent;
  const pool = customPois && customPois.length >= 3 ? customPois : mockPois;
  const excluded = new Set(intent.excludedPoiIds ?? []);
  const scoredPois = pool.filter((poi) => !excluded.has(poi.id)).map((poi) => scorePoi(poi, intent));
  const rankedPois = sortByGoability(scoredPois);
  const routePlan = planRoute(rankedPois, intent);

  return {
    parseResult,
    rankedPois,
    routePlan,
    executionActions: generateExecutionActions(routePlan),
  };
}

export function runAgent(userInput: string, wechatInput: string, seedInput: string): AgentResult {
  const parseResult = parseInput(userInput, wechatInput, seedInput);
  return runAgentFromParseResult(parseResult);
}
