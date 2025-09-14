import { NextRequest } from "next/server";
import { fetchWeatherByCoords } from "@/lib/free-apis/weather";
import { fetchAirByCoords } from "@/lib/free-apis/air";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const lat = Number(searchParams.get("lat") ?? "");
  const lon = Number(searchParams.get("lon") ?? "");
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    return new Response(JSON.stringify({ error: "Provide lat and lon as numbers" }), { status: 400 });
  }

  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      try {
        for (let i = 0; i < 120; i++) {
          try {
            const [weather, air] = await Promise.all([
              fetchWeatherByCoords(lat, lon),
              fetchAirByCoords(lat, lon),
            ]);
            const data = JSON.stringify({ t: Date.now(), weather, air });
            controller.enqueue(encoder.encode(`data: ${data}\n\n`));
          } catch (e: any) {
            controller.enqueue(
              encoder.encode(`event: error\ndata: ${JSON.stringify({ message: e?.message })}\n\n`)
            );
          }
          await new Promise((r) => setTimeout(r, 5000));
        }
        controller.close();
      } catch (e) {
        controller.error(e);
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}


