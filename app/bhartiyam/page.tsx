"use client"
// LOGIC REMOVED: import { useChat } from "ai"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, User, Languages, CheckCircle, AlertTriangle, RefreshCw, Shield } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState /* LOGIC REMOVED: , useEffect */ } from "react"
import { Alert, AlertDescription } from "@/components/ui/alert"

const suggestedQuestions = [
  "Explain Bhagavad Gita Chapter 2, Verse 47 with Sanskrit text and meaning",
  "What does Rigveda say about the concept of Dharma?",
  "Compare Rama's character in Valmiki Ramayana vs Ramcharitmanas",
  "Explain the Gayatri Mantra from Rigveda with correct pronunciation",
  "What are Krishna's main teachings in Bhagavad Gita?",
  "Tell me about Hanuman's devotion from authentic sources",
  "Explain the concept of Karma from Mahabharata",
  "What does Atharvaveda say about healing and medicine?",
]

const verifiedSources = [
  { name: "Rigveda", hindi: "ऋग्वेद", description: "Oldest Veda - Primary Source", verified: true },
  { name: "Yajurveda", hindi: "यजुर्वेद", description: "Ritual procedures - Authenticated", verified: true },
  { name: "Atharvaveda", hindi: "अथर्ववेद", description: "Life guidance - Verified", verified: true },
  { name: "Mahabharata", hindi: "महाभारत", description: "Great epic - Primary Text", verified: true },
  { name: "Bhagavad Gita", hindi: "भगवद्गीता", description: "Krishna's teachings - Authentic", verified: true },
  { name: "Valmiki Ramayana", hindi: "वाल्मीकि रामायण", description: "Original Ramayana - Primary", verified: true },
  { name: "Ramcharitmanas", hindi: "रामचरितमानस", description: "Tulsidas version - Verified", verified: true },
]

// MOCK DATA: Static messages to display chat bubbles in the UI structure
const MOCK_MESSAGES = [
  { id: '1', role: 'user', content: 'What are the main teachings of the Bhagavad Gita?' },
  { id: '2', role: 'assistant', content: 'The Bhagavad Gita, a part of the Mahabharata, centers on three main yogas (paths) for spiritual liberation:\n\n1. **Karma Yoga:** The path of selfless action.\n2. **Bhakti Yoga:** The path of devotion and surrender to the divine.\n3. **Jnana Yoga:** The path of knowledge and philosophical inquiry into the nature of reality.' },
];

export default function BhartiyamPage() {
  // --- STATE & HOOKS (LOGIC COMMENTED OUT) ---
  const [language, setLanguage] = useState("english")
  
  // Hardcoded status/data for displaying the UI shell
  const apiStatus = "ready" as const; 
  const debugInfo = { hasOpenAIKey: true, keyLength: 50 }; 

  // LOGIC REMOVED: useChat hook definition
  /*
  const { messages, input, handleInputChange, handleSubmit, isLoading, error, reload } = useChat({
    api: "/api/chat",
    body: { language },
    onError: (error) => { console.error("Bhartiyam AI error:", error) },
    onFinish: () => { if (apiStatus !== "ready") { setApiStatus("ready") } },
  })
  */
  
  // MOCK VARIABLES for JSX structure
  const messages = MOCK_MESSAGES;
  const input = "";
  const isLoading = false;
  const error = null;

  // MOCK HANDLERS (No actual logic)
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); console.log("Submit MOCK") }
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => { console.log("Input change MOCK", e.target.value) }
  const reload = () => { console.log("Reload MOCK") };
  const handleSuggestedQuestion = (question: string) => { console.log("Suggested Question MOCK: " + question); }
  const retryConnection = () => { console.log("Retry Connection MOCK"); }


  // LOGIC REMOVED: API Check useEffect
  /*
  useEffect(() => {
    const checkAPI = async () => {
      // API call logic removed
    }
    checkAPI()
  }, [])
  */

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg font-devanagari">भा</span>
            </div>
            <h1 className="text-3xl font-bold">Bhartiyam AI Assistant</h1>
            {/* {apiStatus === "ready" && <CheckCircle className="h-5 w-5 text-green-500" title="API Ready" />} */}
            {/* {apiStatus === "error" && <AlertTriangle className="h-5 w-5 text-red-500" title="API Error" />} */}
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            AI chatbot trained exclusively on verified primary literature and authentic cultural resources. Get accurate
            answers about Hindu sacred texts, traditions, and cultural practices from authoritative sources only.
          </p>

          {/* API Status */}
          {/* {apiStatus === "checking" && (
            <div className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300">
              <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse mr-2"></div>
              Consulting verified primary sources...
            </div>
          )} */}

          {apiStatus === "ready" && (
            <div className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
              <Shield className="w-4 h-4 mr-2" />
              Bhartiyam AI Ready - Primary Sources Verified
            </div>
          )}

          {/* {apiStatus === "error" && (
            <Alert className="max-w-2xl mx-auto">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-3">
                  <strong>API Configuration Issue:</strong>
                  {debugInfo && !debugInfo.hasOpenAIKey && (
                    <div>
                      <p>OpenAI API key is missing. Please:</p>
                      <ol className="list-decimal list-inside mt-1 space-y-1 text-sm">
                        <li>
                          Create a <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">.env.local</code> file in
                          your project root
                        </li>
                        <li>
                          Add:{" "}
                          <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">
                            OPENAI_API_KEY=your-api-key-here
                          </code>
                        </li>
                        <li>Restart your development server</li>
                      </ol>
                    </div>
                  )}
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" onClick={retryConnection}>
                      <RefreshCw className="w-4 h-4 mr-1" />
                      Retry Connection
                    </Button>
                  </div>
                </div>
              </AlertDescription>
            </Alert>
          )} */}

          {/* Language Selection */}
          {apiStatus === "ready" && (
            <div className="flex items-center justify-center space-x-2">
              <Languages className="h-4 w-4" />
              {/* Note: setLanguage is a mock setter from useState, kept for UI interaction */}
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="english">English</SelectItem>
                  <SelectItem value="hindi">हिंदी (Hindi)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        {/* Verified Sources */}
        {messages.length === 0 && apiStatus === "ready" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-green-600" />
                <span>Verified Primary Sources:</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
                {verifiedSources.map((source, index) => (
                  <div
                    key={index}
                    className="p-3 border rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="font-semibold">{source.name}</div>
                      {source.verified && <CheckCircle className="h-3 w-3 text-green-600" />}
                    </div>
                    <div className="text-sm font-devanagari text-green-600 dark:text-green-400">{source.hindi}</div>
                    <div className="text-xs text-muted-foreground">{source.description}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <h4 className="font-medium">Ask Bhartiyam AI:</h4>
                <div className="grid md:grid-cols-1 gap-2">
                  {suggestedQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="text-left justify-start h-auto p-3 whitespace-normal bg-transparent"
                      onClick={() => handleSuggestedQuestion(question)}
                    >
                      {question}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Chat Messages */}
        {apiStatus === "ready" && (
          <Card className="min-h-[400px]">
            <ScrollArea className="h-[400px] p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start space-x-3 ${
                      message.role === "user" ? "flex-row-reverse space-x-reverse" : ""
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        message.role === "user" ? "bg-blue-500" : "bg-gradient-to-r from-orange-500 to-red-500"
                      }`}
                    >
                      {message.role === "user" ? (
                        <User className="h-4 w-4 text-white" />
                      ) : (
                        <span className="text-white font-bold text-sm font-devanagari">भा</span>
                      )}
                    </div>
                    <div className={`flex-1 space-y-2 ${message.role === "user" ? "text-right" : ""}`}>
                      <Badge variant={message.role === "user" ? "default" : "secondary"}>
                        {message.role === "user" ? "You" : "Bhartiyam AI"}
                      </Badge>
                      <div
                        className={`prose prose-sm max-w-none ${
                          message.role === "user"
                            ? "bg-blue-50 dark:bg-blue-950/20 p-3 rounded-lg"
                            : "bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 p-3 rounded-lg border border-green-200 dark:border-green-800"
                        }`}
                      >
                        <div className="whitespace-pre-wrap">{message.content}</div>
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
                      <span className="text-white font-bold text-sm font-devanagari animate-pulse">भा</span>
                    </div>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                    <span className="text-sm text-muted-foreground">Consulting verified primary sources...</span>
                  </div>
                )}
                {error && (
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">!</span>
                    </div>
                    <div className="flex-1">
                      <Badge variant="destructive">Error</Badge>
                      <div className="bg-red-50 dark:bg-red-950/20 p-3 rounded-lg mt-2">
                        <p className="text-red-600 dark:text-red-400 text-sm">
                          {"Sorry, there was an error accessing the verified sources. Please try again."}
                        </p>
                        <Button size="sm" variant="outline" className="mt-2 bg-transparent" onClick={() => reload()}>
                          <RefreshCw className="w-3 h-3 mr-1" />
                          Retry
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </Card>
        )}

        {/* Input Form */}
        {apiStatus === "ready" && (
          <form onSubmit={handleSubmit} className="flex space-x-2">
            <Input
              value={input}
              onChange={handleInputChange}
              placeholder={
                language === "hindi"
                  ? "प्रामाणिक स्रोतों से भारतीय धर्म और संस्कृति के बारे में पूछें..."
                  : "Ask about Indian heritage from verified primary sources..."
              }
              className="flex-1"
              disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading || !input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        )}

        {/* Quick Actions */}
        {apiStatus === "ready" && (
          <div className="flex flex-wrap gap-2 justify-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSuggestedQuestion("Show me an authentic shloka from Bhagavad Gita with meaning")}
            >
              Authentic Shloka
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSuggestedQuestion("Explain the meaning of Om (ॐ) from primary Vedic sources")}
            >
              About Om
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSuggestedQuestion("What is Dharma according to verified Mahabharata sources?")}
            >
              Dharma Concept
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
