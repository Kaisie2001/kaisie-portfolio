import { globeData } from "@/lib/globeStore";
import { visitPoint } from "@/lib/visitPoint";
import { appendFile, mkdir, readFile } from "node:fs/promises";
import { NextRequest, NextResponse } from "next/server";

const local = process.env.NODE_ENV === "development";
const directory = ".next/cache";
const path = directory + "/globe-notes.jsonl";
async function recent() {
  if (!local) return (await globeData("notes")).slice(0, 50);
  try {
    const rows = await readFile(path, "utf8");
    return rows.split("\n").filter(Boolean).slice(-50).reverse().map(row => JSON.parse(row));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

export async function GET() {
  try {
    return Response.json(await recent(), {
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
      await globeData("notes", notes => { notes.unshift(note); });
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
