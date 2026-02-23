import fs from "fs";
import path from "path";
import { generateVoice } from "./voiceEngine";
import { renderVideo, getAudioDuration } from "./videoEngine";

export async function generateEpisode(
  text: string,
  language: string,
  tempDir: string,
  finalOutput: string
) {
  fs.mkdirSync(tempDir, { recursive: true });

  const audioPath = path.join(tempDir, "voice.wav");
  generateVoice(script, language, voicePath);

  const duration = await getAudioDuration(audioPath);

  // Split if more than 30 min
  if (duration > 1800) {
    const parts = Math.ceil(duration / 1800);
    const outputs: string[] = [];

    for (let i = 0; i < parts; i++) {
      const partOut = path.join(tempDir, `part_${i + 1}.mp4`);
      await renderVideo(audioPath, partOut);
      outputs.push(partOut);
    }

    fs.copyFileSync(outputs[0], finalOutput); // return first part for now
  } else {
    await renderVideo(audioPath, finalOutput);
  }
}
