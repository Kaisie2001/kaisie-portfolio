import { globeData, globeEnabled } from "@/lib/globeStore";
import { visitPoint } from "@/lib/visitPoint";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  if (!globeEnabled || req.cookies.has("kxin-visit")) return new Response(null, { status: 204 });
  if (req.headers.get("sec-fetch-site") !== "same-origin") return new Response(null, {status: 403});
  const position = visitPoint(req.headers);
  if (!position) return new Response(null, {status: 204});
  await globeData("visits", visits => {
    const key = `${position.lat},${position.lng}`;
    visits[key] = { ...position, count: (visits[key]?.count ?? 0) + 1 };
  });
  const response = new NextResponse(null, {status: 204});
  response.cookies.set("kxin-visit", "1", {
    maxAge: 1800, httpOnly: true, secure: true, sameSite: "lax", path: "/api/visits",
  });
  return response;
}

export async function GET() {
  if (!globeEnabled) return Response.json([]);
  const places = Object.values(await globeData("visits")).map(({lat, lng, count}) => ({
    lat, lng, intensity: Math.min(1, Math.log2(1 + count) / 7),
  }));
  return Response.json(places, {headers: {"Cache-Control": "no-store"}});
}
