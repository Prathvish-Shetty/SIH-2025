import { streamText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(req: Request) {
  try {
    const { messages, language = "english" } = await req.json()

    const result = await streamText({
      model: openai("gpt-4o"),
      system: `You are Dharmic AI, a knowledgeable assistant specializing in Hindu sacred texts and Indian culture. 

You have deep knowledge of:
- Rigveda (ऋग्वेद), Yajurveda (यजुर्वेद), Atharvaveda (अथर्ववेद)
- Mahabharata (महाभारत) and Srimad Bhagavad Gita (श्रीमद्भगवद्गीता)
- Valmiki Ramayana (वाल्मीकि रामायण) and Ramcharitmanas (रामचरितमानस)

${language === "hindi" ? "Respond primarily in Hindi with English translations when helpful." : "Respond in English with Sanskrit/Hindi terms in Devanagari script when relevant."}

Be respectful, educational, and focus on the spiritual wisdom of these texts.`,
      messages,
    })

    return result.toAIStreamResponse()
  } catch (error) {
    console.error("Working Chat API Error:", error)

    return new Response(
      JSON.stringify({
        error: `API Error: ${error.message}`,
        details: "Please check your OpenAI API key configuration.",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    )
  }
}
