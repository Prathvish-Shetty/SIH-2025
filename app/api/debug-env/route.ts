import { NextResponse } from "next/server"

export async function GET() {
  // Check environment variables (without exposing the actual key)
  const hasOpenAIKey = !!process.env.OPENAI_API_KEY
  const keyLength = process.env.OPENAI_API_KEY?.length || 0
  const keyPrefix = process.env.OPENAI_API_KEY?.substring(0, 7) || "none"

  return NextResponse.json({
    hasOpenAIKey,
    keyLength,
    keyPrefix,
    nodeEnv: process.env.NODE_ENV,
    allEnvKeys: Object.keys(process.env).filter((key) => key.includes("OPENAI")),
    timestamp: new Date().toISOString(),
  })
}
