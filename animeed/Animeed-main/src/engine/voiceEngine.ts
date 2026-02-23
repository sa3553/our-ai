import path from "path";
import fs from "fs";
import { execSync } from "child_process";

const VOICE_BASE = path.join(process.cwd(), "voices", "piper_voices");

const VOICE_MAP: Record<string, string> = {
  english: "en_US-lessac-medium.onnx",
  telugu: "te_IN-maya-medium.onnx",
  hindi: "hi_IN-pratham-medium.onnx",
  malayalam: "ml_IN-meera-medium.onnx"
};

export function generateVoice(
  text: string,
  language: string,
  outputWav: string
) {
  const key = language.toLowerCase();
  const voiceFile = VOICE_MAP[key];

  if (!voiceFile) {
    throw new Error(`Unsupported language: ${language}`);
  }

  const modelPath = path.join(VOICE_BASE, voiceFile);

  if (!fs.existsSync(modelPath)) {
    throw new Error(`Voice file missing: ${modelPath}`);
  }

  execSync(
    `echo "${text.replace(/"/g, '\\"')}" | piper -m "${modelPath}" -f "${outputWav}"`,
    { stdio: "inherit" }
  );
}
