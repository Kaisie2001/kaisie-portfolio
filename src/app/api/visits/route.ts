import { visitPoint } from "@/lib/visitPoint";
import { NextRequest, NextResponse } from "next/server";

const key = "kxin:city-visits:v1";
const url = process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN;
const enabled = process.env.VERCEL_ENV === "production" && url && token;

async function redis(command: string[]) {
  const res = await fetch(url!, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(4000),
  });
  if (!res.ok) throw new Error("Visit storage unavailable");
  return (await res.json()).result;
}

export async function POST(req: NextRequest) {
  if (!enabled || req.cookies.has("kxin-visit")) return new Response(null, { status: 204 });
  if (req.headers.get("sec-fetch-site") !== "same-origin") return new Response(null, {status: 403});
  const position = visitPoint(req.headers);
  if (!position) return new Response(null, {status: 204});
  await redis(["HINCRBY", key, JSON.stringify(position), "1"]);
  const response = new NextResponse(null, {status: 204});
  response.cookies.set("kxin-visit", "1", {
    maxAge: 1800, httpOnly: true, secure: true, sameSite: "lax", path: "/api/visits",
  });
  return response;
}

export async function GET() {
  if (!enabled) return Response.json([]);
  const fields: string[] = await redis(["HGETALL", key]);
  const places = [];
  for (let i = 0; i < fields.length; i += 2) {
    if (fields[i] === "unknown") continue;
    const {lat, lng} = JSON.parse(fields[i]);
    const intensity = Math.min(1, Math.log2(1 + Number(fields[i + 1])) / 7);
    places.push({lat, lng, intensity});
  }
  return Response.json(places, {headers: {"Cache-Control": "public, s-maxage=60"}});
}
