import { NextRequest } from "next/server";
import { predict } from "@/lib/ml/inference";

export const runtime = "nodejs";

export async function GET(_req: NextRequest) {
  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      try {
        // Emit a prediction every 2s with synthetic features
        for (let i = 0; i < 60; i++) {
          const hour = (new Date().getHours() + i) % 24;
          const weekday = new Date().getDay();
          const precipitation = Math.random();
          const temperature = 15 + Math.random() * 20;
          const eventFlag = Math.random() > 0.9 ? 1 : 0;
          const features = [[hour, weekday, precipitation, temperature, eventFlag]];
          try {
            const [pred] = await predict(features);
            const data = JSON.stringify({ t: Date.now(), pred });
            controller.enqueue(encoder.encode(`data: ${data}\n\n`));
          } catch (e: any) {
            controller.enqueue(encoder.encode(`event: error\ndata: ${JSON.stringify({ message: e?.message })}\n\n`));
          }
          await new Promise((r) => setTimeout(r, 2000));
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


