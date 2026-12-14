import fs from "node:fs";
import https from "node:https";
import path from "node:path";
import { NextResponse } from "next/server";
import { ruleBasedParser } from "@/app/work/local-life-planning-agent/demo/lib/parsers/RuleBasedParser";
import type {
  Intent,
  MissingField,
  ParseResult,
  Poi,
  PoiCategory,
} from "@/app/work/local-life-planning-agent/demo/lib/types";

export const runtime = "nodejs";

type LlmExtractedIntent = {
  startTime?: string | null;
  locationArea?: string | null;
  geocodeQuery?: string | null;
  durationMinutes?: number | null;
  partySize?: number | null;
  maxCommuteMinutes?: number | null;
  budgetPerPerson?: number | null;
  desiredCategories?: string[] | null;
  needTags?: string[] | null;
  avoidTags?: string[] | null;
  preferQuiet?: boolean | null;
  preferMetro?: boolean | null;
  preferLightDinner?: boolean | null;
  missingFields?: string[] | null;
  clarifyQuestion?: string | null;
};

type GeocodeCacheEntry = {
  lat: number;
  lng: number;
  label: string;
  ts: number;
};

type OsmCacheEntry = {
  pois: Poi[];
  ts: number;
};

const geocodeCache = new Map<string, GeocodeCacheEntry>();
const osmPoiCache = new Map<string, OsmCacheEntry>();
const CACHE_TTL_MS = 1000 * 60 * 30;
let lastNominatimAt = 0;

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function addMinutes(time: string, deltaMinutes: number): string {
  const [hStr, mStr] = time.split(":");
  const h = Number(hStr);
  const m = Number(mStr);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return "21:30";
  const total = ((h * 60 + m + deltaMinutes) % 1440 + 1440) % 1440;
  return `${pad2(Math.floor(total / 60))}:${pad2(total % 60)}`;
}

function normalizeTimeString(raw?: string | null): string | undefined {
  if (!raw || typeof raw !== "string") return undefined;
  const match = raw.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return undefined;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return undefined;
  return `${pad2(h)}:${pad2(m)}`;
}

function normalizeCategories(raw?: string[] | null): PoiCategory[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const valid = new Set<PoiCategory>(["cafe", "restaurant", "mall", "activity"]);
  const picked = raw.filter((c): c is PoiCategory => valid.has(c as PoiCategory));
  return picked.length > 0 ? Array.from(new Set(picked)) : undefined;
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function haversineMeters(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return Math.round(6371000 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function extractJsonObject(raw: string): LlmExtractedIntent | null {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?/i, "")
    .replace(/```$/i, "")
    .trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end <= start) return null;
  try {
    return JSON.parse(cleaned.slice(start, end + 1)) as LlmExtractedIntent;
  } catch {
    return null;
  }
}

function readLocalEnvValue(keyName: string): string | undefined {
  const fromEnv = process.env[keyName]?.trim();
  if (fromEnv) return fromEnv;
  try {
    const envPath = path.join(process.cwd(), ".env.local");
    if (!fs.existsSync(envPath)) return undefined;
    const raw = fs.readFileSync(envPath, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      if (trimmed.startsWith(`${keyName}=`)) {
        const val = trimmed.slice(keyName.length + 1).trim().replace(/^['"]|['"]$/g, "");
        return val || undefined;
      }
    }
  } catch {
    /* ignore unreadable local env */
  }
  return undefined;
}

function postJsonIpv4(
  urlString: string,
  headers: Record<string, string>,
  payload: unknown,
  timeoutMs: number,
): Promise<{ statusCode: number; body: string }> {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(payload);
    const req = https.request(
      urlString,
      {
        method: "POST",
        family: 4,
        timeout: timeoutMs,
        headers: {
          ...headers,
          "Content-Length": String(Buffer.byteLength(body)),
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer | string) => {
          chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
        });
        res.on("end", () => {
          resolve({
            statusCode: res.statusCode ?? 0,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
      },
    );
    req.on("error", reject);
    req.on("timeout", () => {
      req.destroy(new Error("Request timed out"));
    });
    req.write(body);
    req.end();
  });
}

async function callZhipuIntentParser(transcript: string): Promise<
  | { ok: true; extracted: LlmExtractedIntent; model: string }
  | { ok: false; reason: string }
> {
  const apiKey = readLocalEnvValue("ZHIPU_API_KEY");
  if (!apiKey) return { ok: false, reason: `no_key_in_env_or_${process.cwd()}` };

  const model = readLocalEnvValue("ZHIPU_MODEL") || "glm-4-flash";

  const systemPrompt = [
    "提取本地生活行程口语需求，只输出单个 JSON 对象（省略值为 null 或空的字段）。字段：",
    "- startTime: 'HH:MM'（未提及则省略）",
    "- locationArea: 简短商圈/片区名，如 '铜锣湾'、'国贸'（未提及则省略）",
    "- geocodeQuery: 含城市完整地名，如 'Causeway Bay, Hong Kong'、'国贸, 北京'",
    "- durationMinutes: 总分钟数",
    "- partySize: 人数",
    "- budgetPerPerson: 人均预算数字",
    "- desiredCategories: ('cafe'|'restaurant'|'mall'|'activity')[]（仅填用户明确想去的品类：若只说喝咖啡就只填 ['cafe']，不要脑补未提及的餐厅或逛街；有明确多段行程才填多个）",
    "- needTags: string[]（如 '安静','清淡','地铁近','不绕路'）",
    "- avoidTags: string[]（如 '排队长','太远','辣'）",
    "- preferQuiet: boolean, preferMetro: boolean, preferLightDinner: boolean",
    "- missingFields: ('startTime'|'locationArea')[]（缺时间或地点时必填）",
    "- clarifyQuestion: string（有 missingFields 时用一句亲切中文反问，否则省略）",
  ].join("\n");

  try {
    const res = await postJsonIpv4(
      "https://open.bigmodel.cn/api/paas/v4/chat/completions",
      {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      {
        model,
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: transcript },
        ],
      },
      20000,
    );

    if (res.statusCode < 200 || res.statusCode >= 300) {
      return { ok: false, reason: `http_${res.statusCode}:${res.body.slice(0, 120)}` };
    }
    const data = JSON.parse(res.body) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const content = data.choices?.[0]?.message?.content;
    if (!content) return { ok: false, reason: "empty_content" };
    const extracted = extractJsonObject(content);
    if (!extracted) return { ok: false, reason: `bad_json:${content.slice(0, 120)}` };
    return { ok: true, extracted, model };
  } catch (err) {
    return { ok: false, reason: `fetch_err:${err instanceof Error ? err.message : String(err)}` };
  }
}

function mergeParseResult(
  transcript: string,
  base: ParseResult,
  extracted: LlmExtractedIntent,
): { parseResult: ParseResult; clarifyQuestion: string | null; geocodeQuery: string | null } {
  const startTime = normalizeTimeString(extracted.startTime) ?? base.draft.startTime;
  const locationArea =
    (typeof extracted.locationArea === "string" && extracted.locationArea.trim()) ||
    base.draft.locationArea;

  const missingFields: MissingField[] = [];
  if (!startTime) missingFields.push("startTime");
  if (!locationArea) missingFields.push("locationArea");

  const durationMinutes =
    typeof extracted.durationMinutes === "number" && extracted.durationMinutes >= 30
      ? Math.round(extracted.durationMinutes)
      : base.intent.durationMinutes;
  const partySize =
    typeof extracted.partySize === "number" && extracted.partySize >= 1
      ? Math.round(extracted.partySize)
      : base.intent.partySize;
  const maxCommuteMinutes =
    typeof extracted.maxCommuteMinutes === "number" && extracted.maxCommuteMinutes >= 5
      ? Math.round(extracted.maxCommuteMinutes)
      : base.intent.maxCommuteMinutes;
  const budgetPerPerson =
    typeof extracted.budgetPerPerson === "number" && extracted.budgetPerPerson >= 20
      ? Math.round(extracted.budgetPerPerson)
      : base.intent.budgetPerPerson;

  const desiredCategories =
    normalizeCategories(extracted.desiredCategories) ?? base.intent.desiredCategories;
  const needTags = Array.isArray(extracted.needTags)
    ? Array.from(new Set([...base.intent.needTags, ...extracted.needTags.filter(Boolean)]))
    : base.intent.needTags;
  const avoidTags = Array.isArray(extracted.avoidTags)
    ? Array.from(new Set([...base.intent.avoidTags, ...extracted.avoidTags.filter(Boolean)]))
    : base.intent.avoidTags;

  const resolvedStart = startTime ?? base.intent.timeWindow.start;
  const resolvedDuration = durationMinutes ?? 240;

  const mergedIntent: Intent = {
    ...base.intent,
    rawGoal: transcript,
    startTime,
    locationArea,
    durationMinutes: resolvedDuration,
    partySize,
    maxCommuteMinutes,
    budgetPerPerson,
    desiredCategories,
    needTags,
    avoidTags,
    preferQuiet:
      typeof extracted.preferQuiet === "boolean"
        ? extracted.preferQuiet
        : base.intent.preferQuiet,
    preferMetro:
      typeof extracted.preferMetro === "boolean"
        ? extracted.preferMetro
        : base.intent.preferMetro,
    preferLightDinner:
      typeof extracted.preferLightDinner === "boolean"
        ? extracted.preferLightDinner
        : base.intent.preferLightDinner,
    timeWindow: {
      start: resolvedStart,
      end: addMinutes(resolvedStart, resolvedDuration),
    },
  };

  const mergedParse: ParseResult = {
    intent: mergedIntent,
    draft: {
      ...base.draft,
      rawGoal: transcript,
      startTime,
      locationArea,
      durationMinutes: resolvedDuration,
      partySize,
      maxCommuteMinutes,
      budgetPerPerson,
      preferQuiet: mergedIntent.preferQuiet,
      preferMetro: mergedIntent.preferMetro,
      preferLightDinner: mergedIntent.preferLightDinner,
    },
    missingFields,
    confidence: missingFields.length === 0 ? 0.92 : 0.72,
    source: "llm",
  };

  const clarifyQuestion =
    missingFields.length > 0 && typeof extracted.clarifyQuestion === "string"
      ? extracted.clarifyQuestion.trim()
      : null;

  const canonicalFromArea = locationArea ? normalizeGeocodeQuery(locationArea) : null;
  const rawGeo =
    canonicalFromArea && canonicalFromArea !== locationArea
      ? canonicalFromArea
      : (typeof extracted.geocodeQuery === "string" && extracted.geocodeQuery.trim()) ||
        locationArea ||
        null;

  return {
    parseResult: mergedParse,
    clarifyQuestion,
    geocodeQuery: rawGeo,
  };
}

const BEIJING_LANDMARKS = new Set([
  "国贸",
  "三里屯",
  "王府井",
  "东单",
  "西单",
  "前门",
  "合生汇",
  "朝阳大悦城",
  "大悦城",
  "望京",
  "五道口",
  "中关村",
  "南锣鼓巷",
  "后海",
  "大望路",
  "双井",
  "东直门",
  "CBD",
]);

const CITY_LANDMARK_ALIASES: Record<string, string> = {
  铜锣湾: "Causeway Bay, Hong Kong",
  銅鑼灣: "Causeway Bay, Hong Kong",
  "tung lok wan": "Causeway Bay, Hong Kong",
  中环: "Central, Hong Kong",
  中環: "Central, Hong Kong",
  尖沙咀: "Tsim Sha Tsui, Hong Kong",
  旺角: "Mong Kok, Hong Kong",
  湾仔: "Wan Chai, Hong Kong",
  灣仔: "Wan Chai, Hong Kong",
  金钟: "Admiralty, Hong Kong",
  金鐘: "Admiralty, Hong Kong",
  太古: "Tai Koo, Hong Kong",
  陆家嘴: "陆家嘴, 上海",
  静安寺: "静安寺, 上海",
  新天地: "新天地, 上海",
  太古里: "太古里, 成都",
};

function normalizeGeocodeQuery(query: string): string {
  const clean = query.replace(/附近|一带|周边|那边/g, "").trim();
  if (!clean) return "";
  const lower = clean.toLowerCase();
  for (const [alias, canonical] of Object.entries(CITY_LANDMARK_ALIASES)) {
    if (lower.includes(alias.toLowerCase())) {
      return canonical;
    }
  }
  if (BEIJING_LANDMARKS.has(clean) && !clean.includes("北京")) {
    return `${clean}, 北京`;
  }
  return clean;
}

async function waitNominatimSlot() {
  const now = Date.now();
  const waitMs = Math.max(0, 1050 - (now - lastNominatimAt));
  if (waitMs > 0) {
    await new Promise((resolve) => setTimeout(resolve, waitMs));
  }
  lastNominatimAt = Date.now();
}

async function geocodeWithNominatim(query: string): Promise<GeocodeCacheEntry | null> {
  const rawClean = query.replace(/附近|一带|周边|那边/g, "").trim();
  if (!rawClean || /^(当前位置|这|我|附近)/.test(rawClean)) return null;

  const cleanQuery = normalizeGeocodeQuery(rawClean);
  const cacheKey = `v3:${cleanQuery.toLowerCase()}`;
  const cached = geocodeCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return cached;
  }

  await waitNominatimSlot();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=zh,en&q=${encodeURIComponent(
      cleanQuery,
    )}`;
    const res = await fetch(url, {
      headers: {
        "User-Agent": "CassyWuPortfolio-LocalLifeAgent/1.0 (https://kxin.dev)",
        Accept: "application/json",
      },
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const rows = (await res.json()) as Array<{
      lat?: string;
      lon?: string;
      display_name?: string;
    }>;
    const first = rows[0];
    if (!first?.lat || !first?.lon) return null;
    const entry: GeocodeCacheEntry = {
      lat: Number(first.lat),
      lng: Number(first.lon),
      label: first.display_name || cleanQuery,
      ts: Date.now(),
    };
    if (!Number.isFinite(entry.lat) || !Number.isFinite(entry.lng)) return null;
    geocodeCache.set(cacheKey, entry);
    return entry;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

type NominatimPoiRow = {
  place_id?: number;
  osm_type?: string;
  osm_id?: number;
  lat?: string;
  lon?: string;
  category?: string;
  type?: string;
  name?: string;
  display_name?: string;
};

function mapNominatimTypeToCategory(category: string, type: string, fallback: PoiCategory): PoiCategory {
  if (type === "cafe" || type === "coffee_shop" || type === "tea" || type === "bakery") return "cafe";
  if (type === "restaurant" || type === "fast_food" || type === "bistro" || type === "food_court") {
    return "restaurant";
  }
  if (type === "mall" || type === "department_store" || category === "shop") return "mall";
  if (category === "tourism" || category === "leisure" || type === "park" || type === "museum") {
    return "activity";
  }
  return fallback;
}

function buildPoiFromNominatim(
  row: NominatimPoiRow,
  fallbackCategory: PoiCategory,
  centerLat: number,
  centerLng: number,
): Poi | null {
  const rawName = (row.name || row.display_name?.split(",")[0] || "").trim();
  if (!rawName) return null;

  const lat = Number(row.lat);
  const lng = Number(row.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

  const category = mapNominatimTypeToCategory(row.category ?? "", row.type ?? "", fallbackCategory);
  const distanceMeters = haversineMeters(centerLat, centerLng, lat, lng);
  if (distanceMeters > 3500) return null;

  const seed = hashString(`${row.osm_id ?? row.place_id ?? rawName}-${rawName}`);
  const routeEtaMinutes = Math.max(4, Math.min(28, Math.round(distanceMeters / 90) + 3));
  const nearMetro = distanceMeters <= 950;
  const rating = Number((4.2 + ((seed % 7) * 0.1)).toFixed(1));
  const priceByCat: Record<PoiCategory, number> = {
    cafe: 42 + (seed % 26),
    restaurant: 88 + (seed % 65),
    mall: 60 + (seed % 50),
    activity: 20 + (seed % 60),
  };
  const pricePerPerson = priceByCat[category];

  const queueMinutes =
    category === "activity" || category === "mall"
      ? seed % 6
      : category === "cafe"
        ? 2 + (seed % 9)
        : 4 + (seed % 14);
  const crowdLevel = queueMinutes <= 6 ? "low" : queueMinutes <= 12 ? "medium" : "high";

  const sceneTags: string[] = [];
  if (category === "cafe") sceneTags.push("安静", "适合小坐");
  if (category === "restaurant") sceneTags.push("正餐选择", "聚餐友好");
  if (category === "mall") sceneTags.push("室内", "动线方便");
  if (category === "activity") sceneTags.push("逛展散步", "放松节点");
  if (queueMinutes <= 7) sceneTags.push("排队短");
  if (nearMetro) sceneTags.push("近地铁");

  return {
    id: `osm-${row.osm_type ?? "node"}-${row.osm_id ?? row.place_id ?? seed}`,
    name: rawName,
    category,
    x: 50,
    y: 50,
    lat,
    lng,
    distanceMeters,
    rating,
    pricePerPerson,
    sceneTags,
    reviewPositive: [
      nearMetro ? "交通步行便利" : "商圈周边可达",
      queueMinutes <= 7 ? "到店等候可控" : "热门点位口碑稳",
    ],
    reviewNegative: queueMinutes > 10 ? ["高峰时段可能需小等"] : [],
    riskTags: queueMinutes > 12 ? ["高峰排队提醒"] : [],
    openNow: true,
    crowdLevel,
    queueMinutes,
    reservationAvailable: category === "restaurant" && seed % 3 !== 0,
    dealAvailable: seed % 2 === 0,
    routeEtaMinutes,
    nearMetro,
  };
}

function normalizePoiXY(pois: Poi[]): Poi[] {
  if (!pois.length) return pois;
  const lats = pois.map((p) => p.lat ?? 0);
  const lngs = pois.map((p) => p.lng ?? 0);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const latSpan = Math.max(0.002, maxLat - minLat);
  const lngSpan = Math.max(0.002, maxLng - minLng);

  return pois.map((poi) => {
    const lat = poi.lat ?? minLat;
    const lng = poi.lng ?? minLng;
    return {
      ...poi,
      x: Math.round(16 + ((lng - minLng) / lngSpan) * 68),
      y: Math.round(16 + (1 - (lat - minLat) / latSpan) * 68),
    };
  });
}

async function queryNominatimCategory(
  query: string,
  fallbackCategory: PoiCategory,
  centerLat: number,
  centerLng: number,
): Promise<Poi[]> {
  await waitNominatimSlot();
  const dLat = 0.014;
  const dLng = 0.016;
  const viewbox = `${(centerLng - dLng).toFixed(5)},${(centerLat + dLat).toFixed(5)},${(
    centerLng + dLng
  ).toFixed(5)},${(centerLat - dLat).toFixed(5)}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=10&bounded=1&accept-language=zh,en&viewbox=${encodeURIComponent(
      viewbox,
    )}&q=${encodeURIComponent(query)}`;
    const res = await fetch(url, {
      headers: {
        "User-Agent": "CassyWuPortfolio-LocalLifeAgent/1.0 (https://kxin.dev)",
        Accept: "application/json",
      },
      signal: controller.signal,
    });
    if (!res.ok) return [];
    const rows = (await res.json()) as NominatimPoiRow[];
    const pois: Poi[] = [];
    for (const row of rows) {
      const built = buildPoiFromNominatim(row, fallbackCategory, centerLat, centerLng);
      if (built) pois.push(built);
    }
    return pois;
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function fetchOsmPois(centerLat: number, centerLng: number): Promise<Poi[] | null> {
  const cacheKey = `v2:${centerLat.toFixed(3)},${centerLng.toFixed(3)}`;
  const cached = osmPoiCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return cached.pois;
  }

  let cafes = await queryNominatimCategory("cafe", "cafe", centerLat, centerLng);
  if (cafes.length < 2) {
    const cnCafes = await queryNominatimCategory("咖啡", "cafe", centerLat, centerLng);
    cafes = [...cafes, ...cnCafes];
  }
  if (cafes.length < 2) {
    const malls = await queryNominatimCategory("mall", "mall", centerLat, centerLng);
    cafes = [...cafes, ...malls];
  }
  const restaurants = await queryNominatimCategory("restaurant", "restaurant", centerLat, centerLng);

  const dedupe = (list: Poi[]) => {
    const seen = new Set<string>();
    const out: Poi[] = [];
    for (const poi of list) {
      const key = poi.name.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(poi);
    }
    return out.sort((a, b) => a.distanceMeters - b.distanceMeters);
  };

  const uniqueCafes = dedupe(cafes).slice(0, 6);
  const uniqueRestaurants = dedupe(restaurants).slice(0, 10);
  const combined = dedupe([...uniqueCafes, ...uniqueRestaurants]).slice(0, 16);
  if (combined.length < 3) return null;

  const normalized = normalizePoiXY(combined);
  osmPoiCache.set(cacheKey, { pois: normalized, ts: Date.now() });
  return normalized;
}

export async function POST(request: Request) {
  let body: { transcript?: string };
  try {
    body = (await request.json()) as { transcript?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const transcript = (body.transcript ?? "").trim().slice(0, 400);
  if (!transcript) {
    return NextResponse.json({ error: "Transcript is required." }, { status: 400 });
  }

  const ruleBase = ruleBasedParser.parse(transcript, "", "");
  let parseResult: ParseResult = ruleBase;
  let clarifyQuestion: string | null = null;
  let geocodeQuery: string | null = ruleBase.draft.locationArea ?? null;
  let modelUsed: string | null = null;

  const llmAttempt = await callZhipuIntentParser(transcript);
  let llmFallbackReason: string | null = null;
  if (llmAttempt.ok) {
    const merged = mergeParseResult(transcript, ruleBase, llmAttempt.extracted);
    parseResult = merged.parseResult;
    clarifyQuestion = merged.clarifyQuestion;
    geocodeQuery = merged.geocodeQuery;
    modelUsed = llmAttempt.model;
  } else {
    llmFallbackReason = llmAttempt.reason;
  }

  if (parseResult.missingFields.length > 0) {
    return NextResponse.json({
      parseResult,
      clarifyQuestion,
      pois: null,
      poiSource: "none",
      parserSource: parseResult.source,
      modelUsed,
      llmFallbackReason,
    });
  }

  let osmPois: Poi[] | null = null;
  let resolvedAreaLabel: string | null = null;

  if (geocodeQuery) {
    const geo = await geocodeWithNominatim(geocodeQuery);
    if (geo) {
      resolvedAreaLabel = geo.label;
      osmPois = await fetchOsmPois(geo.lat, geo.lng);
    }
  }

  return NextResponse.json({
    parseResult,
    clarifyQuestion: null,
    pois: osmPois,
    poiSource: osmPois ? "osm" : "mock",
    areaLabel: resolvedAreaLabel,
    geocodeQueryUsed: geocodeQuery ? normalizeGeocodeQuery(geocodeQuery) : null,
    parserSource: parseResult.source,
    modelUsed,
  });
}
