import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import Groq from "groq-sdk";

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

const SCENE_DIR = path.join(process.cwd(), "anime_scenes");

export async function POST(req: Request) {
  try {
    const { text, language = "en" } = await req.json();

    if (!text) {
      return NextResponse.json({ success: false, error: "Missing text" });
    }

    if (!fs.existsSync(SCENE_DIR)) {
      fs.mkdirSync(SCENE_DIR, { recursive: true });
    }

    const prompt = `
Create an anime cinematic storyboard.

Rules:
- No characters
- No names
- No text inside image
- Fully visual
- Dynamic camera motion
- 6 to 8 scenes
- Output STRICT JSON ONLY

Format:
[
  {
    "scene": 1,
    "prompt": "anime cinematic description",
    "camera": "camera movement",
    "mood": "emotion"
  }
]

Language: ${language}
Topic:
${text}
`;

    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.6,
    });

    const raw = completion.choices[0].message.content;
    if (!raw) throw new Error("Empty model response");

    const scenes = JSON.parse(raw);

    const output = path.join(SCENE_DIR, "scenes.json");
    fs.writeFileSync(output, JSON.stringify(scenes, null, 2));

    return NextResponse.json({
      success: true,
      sceneCount: scenes.length,
      scenesPath: output,
    });

  } catch (err: any) {
    return NextResponse.json({
      success: false,
      error: err.message,
    });
  }
}
