import { NextResponse } from "next/server"

// Fallback responses for testing
const fallbackResponses = {
  hello:
    "🕉️ Namaste! I am Dharmic AI, your guide to Hindu sacred texts. Ask me about the Vedas, Bhagavad Gita, Ramayana, or any spiritual concept.",
  gita: "The Bhagavad Gita (भगवद्गीता) is a sacred dialogue between Prince Arjuna and Lord Krishna. It contains 700 verses across 18 chapters, covering dharma, karma, and the path to liberation.",
  om: "Om (ॐ) is the primordial sound of the universe mentioned in the Vedas. It represents the cosmic consciousness and is considered the most sacred mantra in Hinduism.",
  dharma:
    "Dharma (धर्म) means righteous duty or the natural order. In the Mahabharata, it's described as that which upholds and supports the universe and society.",
  default:
    "I understand you're asking about Hindu sacred texts. While I'm still learning, I can help with basic concepts about the Vedas, Bhagavad Gita, Ramayana, and other scriptures. Could you ask a more specific question?",
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()
    const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || ""

    let response = fallbackResponses.default

    // Simple keyword matching
    if (lastMessage.includes("hello") || lastMessage.includes("hi") || lastMessage.includes("namaste")) {
      response = fallbackResponses.hello
    } else if (lastMessage.includes("gita") || lastMessage.includes("bhagavad")) {
      response = fallbackResponses.gita
    } else if (lastMessage.includes("om") || lastMessage.includes("ॐ")) {
      response = fallbackResponses.om
    } else if (lastMessage.includes("dharma")) {
      response = fallbackResponses.dharma
    }

    // Simulate streaming response
    const stream = new ReadableStream({
      start(controller) {
        const words = response.split(" ")
        let index = 0

        const interval = setInterval(() => {
          if (index < words.length) {
            const chunk = `data: {"choices":[{"delta":{"content":"${words[index]} "}}]}\n\n`
            controller.enqueue(new TextEncoder().encode(chunk))
            index++
          } else {
            controller.enqueue(new TextEncoder().encode("data: [DONE]\n\n"))
            controller.close()
            clearInterval(interval)
          }
        }, 100)
      },
    })

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    })
  } catch (error) {
    console.error("Fallback chat error:", error)
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 })
  }
}
