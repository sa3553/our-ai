import { generateStory } from "@/lib/groq";
import { generateVoice } from "@/lib/voice";
import { renderVideo } from "@/lib/ffmpeg";
import { NextResponse } from "next/server";

export async function GET() {
  const question = "Why does gravity exist?";

  const story = await generateStory(question);
  await generateVoice(story);
  renderVideo();

  return NextResponse.json({
    success: true,
    video: "/final.mp4",
  });
}

