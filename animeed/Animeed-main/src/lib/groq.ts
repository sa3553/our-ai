import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function generateStory(question: string): Promise<string> {
  const prompt = `
Create a cinematic educational explanation.
Explain the entire topic clearly like a movie episode.
Question: ${question}
`;

  const res = await groq.chat.completions.create({
    model: "llama3-70b-8192",
    messages: [{ role: "user", content: prompt }],
  });

  return res.choices[0].message.content;
}
