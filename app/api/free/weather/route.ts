import { NextRequest, NextResponse } from "next/server";
import { fetchWeatherByCoords } from "@/lib/free-apis/weather";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const lat = Number(searchParams.get("lat") ?? "");
  const lon = Number(searchParams.get("lon") ?? "");
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    return NextResponse.json({ error: "Provide lat and lon as numbers" }, { status: 400 });
  }
  try {
    const data = await fetchWeatherByCoords(lat, lon);
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Weather fetch failed" }, { status: 500 });
  }
}


