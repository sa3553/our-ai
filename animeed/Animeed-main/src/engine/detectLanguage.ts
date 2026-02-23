export function detectLanguage(text: string): string {
  if (/[ఀ-౿]/.test(text)) return "te";
  if (/[अ-ह]/.test(text)) return "hi";
  if (/[ぁ-んァ-ン]/.test(text)) return "ja";
  if (/[a-zA-Z]/.test(text)) return "en";
  return "en";
}
