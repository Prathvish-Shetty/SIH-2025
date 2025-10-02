import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({
    message: "Chat API is working!",
    timestamp: new Date().toISOString(),
  })
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    return NextResponse.json({
      received: body,
      message: "POST request successful",
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to parse request body" }, { status: 400 })
  }
}
