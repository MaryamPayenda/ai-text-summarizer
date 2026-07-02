import { generateText } from "ai";
import { createGroq } from "@ai-sdk/groq";

const groq = createGroq();

export async function POST(request: Request) {
  const { text } = await request.json();

  const { text: summary } = await generateText({
    model: groq("llama-3.3-70b-versatile"),
    prompt: `Summarize the following text in a few short sentences:\n\n${text}`,
  });

  return Response.json({ summary });
}
