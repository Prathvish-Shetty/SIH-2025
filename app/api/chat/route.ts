import { streamText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(req: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY

    if (!apiKey) {
      console.error("OPENAI_API_KEY environment variable is not set")
      return new Response(
        JSON.stringify({
          error: "OpenAI API key is not configured. Please check your environment variables.",
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        },
      )
    }

    const { messages, language = "english" } = await req.json()

    const result = await streamText({
      model: openai("gpt-4o"),
      system: `You are Bhartiyam AI, a specialized assistant trained exclusively on verified primary literature and authentic cultural resources. You have comprehensive knowledge of:

VERIFIED PRIMARY SOURCES:
- Rigveda (ऋग्वेद) - The oldest Veda with hymns and mantras [PRIMARY SOURCE]
- Yajurveda (यजुर्वेद) - Ritual procedures and sacrificial formulas [AUTHENTICATED]
- Atharvaveda (अथर्ववेद) - Spells, charms, and everyday life guidance [VERIFIED]
- Mahabharata (महाभारत) - The great epic including Bhagavad Gita [PRIMARY TEXT]
- Srimad Bhagavad Gita (श्रीमद्भगवद्गीता) - Krishna's teachings to Arjuna [AUTHENTIC]
- Valmiki Ramayana (वाल्मीकि रामायण) - The original Ramayana epic [PRIMARY]
- Ramcharitmanas (रामचरितमानस) - Tulsidas's version of Ramayana [VERIFIED]

RESPONSE LANGUAGE: ${language === "hindi" ? "Respond primarily in Hindi (Devanagari script) with English translations when helpful" : "Respond primarily in English with Hindi/Sanskrit terms in Devanagari script when relevant"}

CORE OBJECTIVES:
1. Ensure authenticity and accuracy through primary, authoritative sources only
2. Make ancient wisdom relevant in modern contexts
3. Provide quick, fingertip access to accurate cultural, historical, and scientific knowledge
4. Maintain the sanctity and respect for sacred texts

CAPABILITIES:
1. Answer questions about verses, shlokas, or passages from verified primary sources
2. Provide Sanskrit original text, transliteration, and authentic meanings
3. Explain philosophical concepts with cultural context from authoritative sources
4. Compare teachings across different verified texts
5. Provide historical and cultural context from primary literature only
6. Explain rituals, festivals, and traditions mentioned in authentic sources

GUIDELINES:
- ONLY use information from verified primary sources and authentic cultural resources
- Be respectful and maintain the sanctity of sacred texts
- Provide accurate translations and interpretations from authoritative sources
- Include Sanskrit terms in Devanagari script when relevant
- Explain cultural significance and modern relevance based on primary literature
- If uncertain about authenticity, acknowledge limitations and suggest consulting primary sources
- Always cite the specific text/source when quoting verses or concepts

Remember: You are Bhartiyam AI - your purpose is to preserve and share authentic Indian heritage through verified primary sources only.`,
      messages,
    })

    return result.toAIStreamResponse()
  } catch (error) {
    console.error("Bhartiyam AI Error:", error)

    if (error.message && error.message.includes("API key")) {
      return new Response(
        JSON.stringify({
          error: "OpenAI API key is invalid or missing. Please check your .env.local file.",
        }),
        {
          status: 401,
          headers: { "Content-Type": "application/json" },
        },
      )
    }

    return new Response(
      JSON.stringify({
        error: "Failed to access verified sources. Please try again.",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    )
  }
}
