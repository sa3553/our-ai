import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

/*
  This version works with semantic-scenes output:

  {
    success: true,
    language: "en",
    total_scenes: 5,
    scenes: [...]
  }
*/

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { scenesPath, style = "anime cinematic", engine = "stable-diffusion" } = body;

    if (!scenesPath) {
      return NextResponse.json(
        { success: false, error: "scenesPath is required" },
        { status: 400 }
      );
    }

    const fullPath = path.join(process.cwd(), scenesPath);

    if (!fs.existsSync(fullPath)) {
      return NextResponse.json(
        { success: false, error: "Scenes file not found" },
        { status: 404 }
      );
    }

    const raw = JSON.parse(fs.readFileSync(fullPath, "utf-8"));

    // ✅ FIX: support semantic-scenes structure
    const scenesArray = raw.scenes;

    if (!Array.isArray(scenesArray)) {
      return NextResponse.json(
        { success: false, error: "Invalid scenes format" },
        { status: 400 }
      );
    }

    const prompts = scenesArray.map((scene: any) => {
      const {
        scene_id,
        intent,
        core_idea,
        visual_style,
        motion,
        emotion,
        complexity,
      } = scene;

      const prompt = `
${style} illustration,
${visual_style || "dynamic educational visualization"},
subject: ${core_idea || intent},
camera movement: ${motion || "smooth cinematic pan"},
emotion: ${emotion || "neutral"},
complexity level: ${complexity || "medium"},
high detail, dramatic lighting,
anime shading, depth of field,
no text, no watermark,
no static characters,
studio quality, 4k
      `.trim();

      return {
        scene_id,
        engine,
        prompt,
      };
    });

    return NextResponse.json({
      success: true,
      total_prompts: prompts.length,
      prompts,
    });

  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        error: err.message || "Unexpected server error",
      },
      { status: 500 }
    );
  }
}

