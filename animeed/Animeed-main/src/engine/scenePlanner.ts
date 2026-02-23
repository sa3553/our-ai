export type Scene = {
  id: number;
  narration: string;
  duration: number;
  visual: string;
};

export function planScenes(text: string, language: string): Scene[] {
  const sentences = text.split(/[.?!]/).filter(Boolean);

  return sentences.map((s, i) => ({
    id: i + 1,
    narration: s.trim(),
    duration: Math.min(6, Math.max(4, s.length / 18)),
    visual: "concept-motion"
  }));
}
