import path from "node:path";
import fs from "node:fs";
import * as ort from "onnxruntime-node";

type ModelCache = {
  session?: ort.InferenceSession;
  inputName?: string;
};

const cache: ModelCache = {};

export async function loadModelOnce(modelRelativePath = "ml/models/traffic_congestion_rf.onnx") {
  if (cache.session) return cache;
  const modelPath = path.resolve(process.cwd(), modelRelativePath);
  if (!fs.existsSync(modelPath)) {
    throw new Error(`ONNX model not found at ${modelPath}. Train it via: python ml/train.py`);
  }

  const session = await ort.InferenceSession.create(modelPath, {
    executionProviders: ["cpuExecutionProvider"],
  });

  // We know input name from training script: "input"
  cache.session = session;
  cache.inputName = "input";
  return cache;
}

export async function predict(features: number[][]) {
  const { session, inputName } = await loadModelOnce();
  if (!session || !inputName) throw new Error("Model not loaded");

  const input = new ort.Tensor("float32", Float32Array.from(features.flat()), [features.length, features[0].length]);
  const outputs = await session.run({ [inputName]: input });

  // Typical skl2onnx output name is "variable" or similar; get first tensor
  const firstKey = Object.keys(outputs)[0];
  const out = outputs[firstKey];
  const values = Array.from(out.data as Float32Array | number[]);
  return values;
}


