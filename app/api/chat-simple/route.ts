import { streamText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()

    const result = await streamText({
      model: openai("gpt-4o"),
      system:
        "You are Dharmic AI, a helpful assistant specializing in Hindu sacred texts and Indian culture. Respond with knowledge about Vedas, Bhagavad Gita, Ramayana, and other Hindu scriptures.",
      messages,
    })

    return result.toAIStreamResponse()
  } catch (error) {
    console.error("Simple Chat API Error:", error)
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}
