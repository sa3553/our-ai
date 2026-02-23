import fs from "fs";
import path from "path";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! });

export async function generateScenes(script: string) {
  const res = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: `
Split the following explanation into 3 short visual scenes.
Each scene must describe a simple anime-style image.

Return JSON only:
[
  { "scene": 1, "prompt": "..." },
  { "scene": 2, "prompt": "..." },
  { "scene": 3, "prompt": "..." }
]

TEXT:
${script}
`
      }
    ]
  });

  return JSON.parse(res.choices[0].message.content!);
}
