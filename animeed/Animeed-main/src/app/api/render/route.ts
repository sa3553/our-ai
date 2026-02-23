import { execSync } from "child_process";
import path from "path";
import fs from "fs";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    const imgDir = path.join(process.cwd(), "anime_images");
    const audio = path.join(process.cwd(), "anime_temp", "voice.wav");
    const outDir = path.join(process.cwd(), "final_anime_videos");

    fs.mkdirSync(outDir, { recursive: true });

    const output = path.join(outDir, `anime_${Date.now()}.mp4`);

    execSync(`
      ffmpeg -y -framerate 1 \
      -pattern_type glob -i "${imgDir}/*.png" \
      -i "${audio}" \
      -c:v libx264 -pix_fmt yuv420p \
      -c:a aac -shortest "${output}"
    `);

    return NextResponse.json({
      success: true,
      videoPath: output,
    });

  } catch (err: any) {
    return NextResponse.json({
      success: false,
      error: err.message,
    });
  }
}
