import { NextRequest, NextResponse } from "next/server";
import { predict } from "@/lib/ml/inference";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const features: number[][] = body?.features;
    if (!Array.isArray(features) || features.length === 0 || !Array.isArray(features[0])) {
      return NextResponse.json({ error: "Invalid 'features' format. Expect number[][]" }, { status: 400 });
    }
    const outputs = await predict(features);
    return NextResponse.json({ predictions: outputs });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Prediction error" }, { status: 500 });
  }
}


