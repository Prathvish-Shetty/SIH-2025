"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, User, Sparkles, Languages, CheckCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const suggestedQuestions = [
  "Explain Bhagavad Gita Chapter 2, Verse 47",
  "What does Rigveda say about Dharma?",
  "Compare Rama's character in two texts",
]

const availableTexts = [
  { name: "Rigveda", hindi: "ऋग्वेद", description: "Oldest Veda with hymns" },
  { name: "Mahabharata", hindi: "महाभारत", description: "Great epic" },
  { name: "Bhagavad Gita", hindi: "भगवद्गीता", description: "Krishna's teachings" },
]

export default function ChatPage() {
  const messages = [
    { id: 1, role: "user", content: "Tell me about Karma" },
    { id: 2, role: "assistant", content: "Karma in Mahabharata means action guided by Dharma." },
  ]

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg font-devanagari">ॐ</span>
            </div>
            <h1 className="text-3xl font-bold">Dharmic AI Assistant</h1>
            <CheckCircle className="h-5 w-5 text-green-500" />
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ask me anything about Hindu sacred texts from the DharmicData repository.
          </p>

          {/* Language selector */}
          <div className="flex items-center justify-center space-x-2">
            <Languages className="h-4 w-4" />
            <Select defaultValue="english">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="english">English</SelectItem>
                <SelectItem value="hindi">हिंदी (Hindi)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Available Texts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Sparkles className="h-5 w-5" />
              <span>Sacred Texts Available:</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
              {availableTexts.map((text, index) => (
                <div key={index} className="p-3 border rounded-lg bg-gradient-to-r from-orange-50 to-red-50">
                  <div className="font-semibold">{text.name}</div>
                  <div className="text-sm font-devanagari text-orange-600">{text.hindi}</div>
                  <div className="text-xs text-muted-foreground">{text.description}</div>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Try asking:</h4>
              <div className="grid gap-2">
                {suggestedQuestions.map((q, i) => (
                  <Button key={i} variant="outline" className="text-left justify-start h-auto p-3 whitespace-normal bg-transparent">
                    {q}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Chat Messages */}
        <Card className="min-h-[400px]">
          <ScrollArea className="h-[400px] p-4">
            <div className="space-y-4">
              {messages.map((m) => (
                <div key={m.id} className={`flex items-start space-x-3 ${m.role === "user" ? "flex-row-reverse space-x-reverse" : ""}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${m.role === "user" ? "bg-blue-500" : "bg-gradient-to-r from-orange-500 to-red-500"}`}>
                    {m.role === "user" ? <User className="h-4 w-4 text-white" /> : <span className="text-white font-bold text-sm font-devanagari">ॐ</span>}
                  </div>
                  <div className={`flex-1 space-y-2 ${m.role === "user" ? "text-right" : ""}`}>
                    <Badge variant={m.role === "user" ? "default" : "secondary"}>
                      {m.role === "user" ? "You" : "Dharmic AI"}
                    </Badge>
                    <div className="bg-orange-50 p-3 rounded-lg whitespace-pre-wrap">{m.content}</div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </Card>

        {/* Input Form */}
        <form className="flex space-x-2">
          <Input placeholder="Ask about Hindu sacred texts..." className="flex-1" />
          <Button type="submit">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  )
}
