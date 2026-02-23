import gTTS from "gtts";
import fs from "fs";
import path from "path";

export async function generateVoice(text: string) {
  return new Promise<void>((resolve) => {
    const output = path.join(process.cwd(), "public", "voice.mp3");
    const tts = new gTTS(text, "en");
    tts.save(output, () => resolve());
  });
}
