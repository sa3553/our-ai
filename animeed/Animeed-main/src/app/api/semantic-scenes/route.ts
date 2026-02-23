import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const text = body.text;
    const language = body.language || "auto";

    if (!text || typeof text !== "string") {
      return NextResponse.json(
        { success: false, error: "Invalid text input" },
        { status: 400 }
      );
    }

    const prompt = `
You are a semantic scene generator for an AI anime video system.

STRICT RULES:
- Output ONLY valid JSON
- NO explanations
- NO markdown
- NO text outside JSON

TASK:
Convert the input into cinematic semantic scenes.

INPUT LANGUAGE: ${language}
INPUT TEXT:
"""${text}"""

OUTPUT JSON FORMAT:
{
  "language": "<detected_language>",
  "total_scenes": number,
  "scenes": [
    {
      "scene_id": number,
      "intent": string,
      "core_idea": string,
      "visual_style": string,
      "motion": string,
      "emotion": string,
      "complexity": string,
      "duration_sec": number
    }
  ]
}
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      temperature: 0.2,
      max_tokens: 1200,
      messages: [
        {
          role: "system",
          content:
            "You are a JSON-only API. Return valid JSON only.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const raw = completion.choices[0]?.message?.content || "";

    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) {
      return NextResponse.json(
        { success: false, error: "Invalid JSON from model", raw },
        { status: 500 }
      );
    }

    const parsed = JSON.parse(match[0]);

    return NextResponse.json({
      success: true,
      ...parsed,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
