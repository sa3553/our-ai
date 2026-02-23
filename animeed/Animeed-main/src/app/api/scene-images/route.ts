import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const SCENE_FILE = path.join(process.cwd(), "anime_scenes", "scenes.json");
const IMAGE_DIR = path.join(process.cwd(), "anime_images");
const PYTHON_SCRIPT = path.join(process.cwd(), "src", "python", "sd_generate.py");

export async function POST() {
  try {
    if (!fs.existsSync(SCENE_FILE)) {
      return NextResponse.json(
        { success: false, error: "scenes.json not found" },
        { status: 400 }
      );
    }

    fs.mkdirSync(IMAGE_DIR, { recursive: true });

    execSync(
      `python "${PYTHON_SCRIPT}" "${SCENE_FILE}" "${IMAGE_DIR}"`,
      { stdio: "inherit" }
    );

    const images = fs
      .readdirSync(IMAGE_DIR)
      .filter(f => f.endsWith(".png"));

    if (images.length === 0) {
      throw new Error("No images generated");
    }

    return NextResponse.json({
      success: true,
      imageCount: images.length,
      images: images
    });

  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
