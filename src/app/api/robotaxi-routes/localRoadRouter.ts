import { readFile } from "node:fs/promises";
import path from "node:path";
import type { FeatureCollection, LineString } from "geojson";

export type LocalRouteProfile = "foot-walking" | "driving-car";

type LngLat = [number, number];
type Edge = { to: string; weight: number };

type RoadGraph = {
  coords: Map<string, LngLat>;
  adj: Map<string, Edge[]>;
  mainNodes: string[];
  mainSet: Set<string>;
};

const DRIVABLE_HIGHWAYS = new Set([
  "trunk",
  "trunk_link",
  "primary",
  "primary_link",
  "secondary",
  "secondary_link",
  "tertiary",
  "tertiary_link",
  "residential",
  "unclassified",
  "service",
]);

let cachedGraphs: Promise<{
  walkable: RoadGraph;
  drivable: RoadGraph;
}> | null = null;

function nodeKey([lng, lat]: LngLat): string {
  return `${lng.toFixed(6)},${lat.toFixed(6)}`;
}

function approxMeters(a: LngLat, b: LngLat): number {
  const midLatRad = (((a[1] + b[1]) / 2) * Math.PI) / 180;
  const dx = (b[0] - a[0]) * 111_320 * Math.cos(midLatRad);
  const dy = (b[1] - a[1]) * 110_540;
  return Math.hypot(dx, dy);
}

function buildGraphFromGeoJson(
  geojson: FeatureCollection,
  filterFn: (highway: string) => boolean,
): RoadGraph {
  const coords = new Map<string, LngLat>();
  const rawAdj = new Map<string, Map<string, number>>();

  const addEdge = (aKey: string, bKey: string, weight: number) => {
    if (aKey === bKey || weight <= 0) return;
    let mapA = rawAdj.get(aKey);
    if (!mapA) {
      mapA = new Map();
      rawAdj.set(aKey, mapA);
    }
    const prev = mapA.get(bKey);
    if (prev == null || weight < prev) {
      mapA.set(bKey, weight);
    }
  };

  for (const feature of geojson.features) {
    if (feature.geometry?.type !== "LineString") continue;
    const highway = String(feature.properties?.highway ?? "");
    if (!filterFn(highway)) continue;
    const pts = feature.geometry.coordinates as LngLat[];
    for (let i = 0; i < pts.length - 1; i += 1) {
      const a = pts[i]!;
      const b = pts[i + 1]!;
      const aKey = nodeKey(a);
      const bKey = nodeKey(b);
      if (!coords.has(aKey)) coords.set(aKey, [a[0], a[1]]);
      if (!coords.has(bKey)) coords.set(bKey, [b[0], b[1]]);
      const w = approxMeters(a, b);
      addEdge(aKey, bKey, w);
      addEdge(bKey, aKey, w);
    }
  }

  const adj = new Map<string, Edge[]>();
  for (const [k, neighbors] of rawAdj) {
    adj.set(
      k,
      Array.from(neighbors.entries()).map(([to, weight]) => ({ to, weight })),
    );
  }

  // Extract largest connected component so every snapped node pair is reachable
  const visited = new Set<string>();
  let mainNodes: string[] = [];
  for (const start of adj.keys()) {
    if (visited.has(start)) continue;
    const comp: string[] = [];
    const queue = [start];
    visited.add(start);
    for (let head = 0; head < queue.length; head += 1) {
      const cur = queue[head]!;
      comp.push(cur);
      for (const edge of adj.get(cur) ?? []) {
        if (!visited.has(edge.to)) {
          visited.add(edge.to);
          queue.push(edge.to);
        }
      }
    }
    if (comp.length > mainNodes.length) {
      mainNodes = comp;
    }
  }

  return {
    coords,
    adj,
    mainNodes,
    mainSet: new Set(mainNodes),
  };
}

async function getRoadGraphs() {
  if (!cachedGraphs) {
    cachedGraphs = (async () => {
      const filePath = path.join(
        process.cwd(),
        "public",
        "data",
        "robotaxi-map",
        "base_roads.geojson",
      );
      const raw = await readFile(filePath, "utf-8");
      const geojson = JSON.parse(raw) as FeatureCollection;
      return {
        walkable: buildGraphFromGeoJson(
          geojson,
          (highway) => highway !== "construction",
        ),
        drivable: buildGraphFromGeoJson(geojson, (highway) =>
          DRIVABLE_HIGHWAYS.has(highway),
        ),
      };
    })();
  }
  return cachedGraphs;
}

function nearestMainNode(graph: RoadGraph, target: LngLat): string | null {
  let bestKey: string | null = null;
  let bestDist = Infinity;
  for (const key of graph.mainNodes) {
    const pt = graph.coords.get(key);
    if (!pt) continue;
    const d = approxMeters(pt, target);
    if (d < bestDist) {
      bestDist = d;
      bestKey = key;
    }
  }
  return bestKey;
}

function dijkstraPath(
  graph: RoadGraph,
  startKey: string,
  endKey: string,
): LngLat[] | null {
  if (startKey === endKey) {
    const pt = graph.coords.get(startKey);
    return pt ? [pt] : null;
  }

  const dist = new Map<string, number>([[startKey, 0]]);
  const prev = new Map<string, string>();
  const heap: Array<{ key: string; cost: number }> = [{ key: startKey, cost: 0 }];

  const push = (item: { key: string; cost: number }) => {
    heap.push(item);
    let idx = heap.length - 1;
    while (idx > 0) {
      const parent = (idx - 1) >> 1;
      if (heap[parent]!.cost <= heap[idx]!.cost) break;
      [heap[parent], heap[idx]] = [heap[idx]!, heap[parent]!];
      idx = parent;
    }
  };

  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0 && last) {
      heap[0] = last;
      let idx = 0;
      const len = heap.length;
      while (true) {
        let smallest = idx;
        const left = idx * 2 + 1;
        const right = left + 1;
        if (left < len && heap[left]!.cost < heap[smallest]!.cost) smallest = left;
        if (right < len && heap[right]!.cost < heap[smallest]!.cost) smallest = right;
        if (smallest === idx) break;
        [heap[idx], heap[smallest]] = [heap[smallest]!, heap[idx]!];
        idx = smallest;
      }
    }
    return top;
  };

  while (heap.length > 0) {
    const cur = pop();
    if (!cur) break;
    if (cur.cost > (dist.get(cur.key) ?? Infinity)) continue;
    if (cur.key === endKey) break;

    for (const edge of graph.adj.get(cur.key) ?? []) {
      const nextCost = cur.cost + edge.weight;
      if (nextCost < (dist.get(edge.to) ?? Infinity)) {
        dist.set(edge.to, nextCost);
        prev.set(edge.to, cur.key);
        push({ key: edge.to, cost: nextCost });
      }
    }
  }

  if (!prev.has(endKey)) return null;

  const keys: string[] = [];
  let walk: string | undefined = endKey;
  while (walk) {
    keys.push(walk);
    if (walk === startKey) break;
    walk = prev.get(walk);
  }
  keys.reverse();

  return keys
    .map((k) => graph.coords.get(k))
    .filter((pt): pt is LngLat => Boolean(pt));
}

function dedupeConsecutiveCoords(points: LngLat[]): LngLat[] {
  const out: LngLat[] = [];
  for (const pt of points) {
    const prev = out[out.length - 1];
    if (!prev || approxMeters(prev, pt) > 0.5) {
      out.push(pt);
    }
  }
  return out;
}

/**
 * Computes a local road-network shortest path from base_roads.geojson when ORS is unavailable.
 */
export async function computeLocalRoadRoute(
  profile: LocalRouteProfile,
  from: LngLat,
  to: LngLat,
  label: string,
  waypoints?: LngLat[],
): Promise<FeatureCollection<LineString> | null> {
  try {
    const graphs = await getRoadGraphs();
    const graph =
      profile === "driving-car" && graphs.drivable.mainNodes.length > 0
        ? graphs.drivable
        : graphs.walkable;

    const stops: LngLat[] = waypoints?.length ? [from, ...waypoints, to] : [from, to];
    const stitched: LngLat[] = [from];

    for (let i = 0; i < stops.length - 1; i += 1) {
      const a = stops[i]!;
      const b = stops[i + 1]!;
      const startNode = nearestMainNode(graph, a);
      const endNode = nearestMainNode(graph, b);
      const leg =
        startNode && endNode ? dijkstraPath(graph, startNode, endNode) : null;
      if (leg?.length) {
        stitched.push(...leg);
      } else {
        stitched.push(b);
      }
    }
    stitched.push(to);

    const coords = dedupeConsecutiveCoords(stitched);
    if (coords.length < 2) {
      coords.push(to);
    }

    return {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          geometry: {
            type: "LineString",
            coordinates: coords,
          },
          properties: {
            route_id: label.replace(/\s+/g, "_").toLowerCase(),
            profile,
            label,
            point_count: coords.length,
            generated_by: "local_osm_road_graph",
          },
        },
      ],
    };
  } catch {
    return null;
  }
}
