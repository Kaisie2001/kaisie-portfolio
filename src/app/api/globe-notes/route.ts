import { visitPoint } from "@/lib/visitPoint";
import { appendFile, mkdir, readFile } from "node:fs/promises";
import { NextRequest, NextResponse } from "next/server";

const local = process.env.NODE_ENV === "development";
const directory = ".next/cache";
const path = directory + "/globe-notes.jsonl";
const key = "kxin:globe-notes:v1";

async function store(command: string[]) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token || process.env.VERCEL_ENV !== "production") throw new Error();
  const response = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(4000),
  });
  if (!response.ok) throw new Error();
  const data = await response.json();
  if (data.error || data.result == null) throw new Error();
  return data.result;
}

async function recent(): Promise<string[]> {
  if (!local) return store(["LRANGE", key, "0", "49"]);
  try {
    const rows = await readFile(path, "utf8");
    return rows.split("\n").filter(Boolean).slice(-50).reverse();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

export async function GET() {
  try {
    return Response.json((await recent()).map(row => JSON.parse(row)), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return new Response(null, {status: 503});
  }
}

export async function POST(req: NextRequest) {
  if (req.headers.get("sec-fetch-site") !== "same-origin") return new Response(null, {status: 403});
  if (!local && req.cookies.has("globe-cooldown")) return new Response(null, {status: 429});
  const body = await req.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!text || text.length > 280) return new Response(null, {status: 400});
  const note = {id: crypto.randomUUID(), text, position: local ? null : visitPoint(req.headers)};
  try {
    if (local) {
      await mkdir(directory, {recursive: true});
      await appendFile(path, JSON.stringify(note) + "\n");
    } else {
      await store(["LPUSH", key, JSON.stringify(note)]);
    }
    const response = NextResponse.json(note, {status: 201});
    if (!local) response.cookies.set("globe-cooldown", "1", {
      maxAge: 30, httpOnly: true, secure: true, sameSite: "strict", path: "/api/globe-notes",
    });
    return response;
  } catch {
    return new Response(null, {status: 503});
  }
}
