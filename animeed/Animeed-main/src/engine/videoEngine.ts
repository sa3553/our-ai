import { execSync } from "child_process";
import fs from "fs";
import path from "path";

export async function getAudioDuration(file: string): Promise<number> {
  const out = execSync(
    `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${file}"`
  );
  return parseFloat(out.toString().trim());
}

export async function renderVideo(
  audioPath: string,
  outPath: string
) {
  const duration = await getAudioDuration(audioPath);

  const FINAL_MIN = 180;   // 3 minutes
  const FINAL_MAX = 1800;  // 30 minutes

  const finalDuration = Math.min(
    Math.max(duration, FINAL_MIN),
    FINAL_MAX
  );

  execSync(
    `ffmpeg -y -f lavfi -i "color=c=black:s=1280x720:d=${finalDuration}" -i "${audioPath}" -shortest -pix_fmt yuv420p "${outPath}"`
  );
}
