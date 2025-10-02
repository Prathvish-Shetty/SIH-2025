"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function DebugChat() {
  const [testResult, setTestResult] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)

  const testAPI = async () => {
    setIsLoading(true)
    try {
      // Test the API endpoint
      const response = await fetch("/api/test-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ test: "Hello from debug" }),
      })

      const data = await response.json()
      setTestResult(JSON.stringify(data, null, 2))
    } catch (error) {
      setTestResult(`Error: ${error.message}`)
    }
    setIsLoading(false)
  }

  const testChatAPI = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ role: "user", content: "Hello" }],
          language: "english",
        }),
      })

      if (response.ok) {
        setTestResult("Chat API is responding correctly!")
      } else {
        const errorText = await response.text()
        setTestResult(`Chat API Error: ${response.status} - ${errorText}`)
      }
    } catch (error) {
      setTestResult(`Chat API Error: ${error.message}`)
    }
    setIsLoading(false)
  }

  return (
    <Card className="max-w-md mx-auto mt-8">
      <CardHeader>
        <CardTitle>Debug Chat API</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex space-x-2">
          <Button onClick={testAPI} disabled={isLoading}>
            Test API
          </Button>
          <Button onClick={testChatAPI} disabled={isLoading}>
            Test Chat
          </Button>
        </div>

        {testResult && (
          <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded text-sm">
            <pre>{testResult}</pre>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
