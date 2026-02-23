import translate from "@vitalets/google-translate-api";
import { lockTerms, unlockTerms } from "./autoTermLock";

export async function processLanguage(text: string, lang: string) {
  if (lang === "en") return text;

  const { locked, terms } = lockTerms(text);
  const translated = await translate(locked, { to: lang });

  return unlockTerms(translated.text, terms);
}
