import { NextRequest, NextResponse } from "next/server";
import { fetchAirByCoords } from "@/lib/free-apis/air";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const lat = Number(searchParams.get("lat") ?? "");
  const lon = Number(searchParams.get("lon") ?? "");
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    return NextResponse.json({ error: "Provide lat and lon as numbers" }, { status: 400 });
  }
  try {
    const data = await fetchAirByCoords(lat, lon);
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Air data fetch failed" }, { status: 500 });
  }
}


