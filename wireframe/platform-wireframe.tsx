import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function PlatformWireframe() {
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 bg-gray-50 min-h-screen">
      {/* Header Wireframe */}
      <Card className="border-2 border-dashed border-gray-400">
        <CardHeader>
          <CardTitle className="text-center">HEADER / NAVIGATION</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center">
                <span className="text-xs">LOGO</span>
              </div>
              <span className="font-bold">Bhartiyam</span>
            </div>
            <div className="flex space-x-4 text-sm">
              <span className="border border-gray-400 px-2 py-1">Home</span>
              <span className="border border-gray-400 px-2 py-1">Bhartiyam AI</span>
              <span className="border border-gray-400 px-2 py-1">HeritageBazzar</span>
              <span className="border border-gray-400 px-2 py-1">Dharohar TV</span>
              <span className="border border-gray-400 px-2 py-1">Sangam</span>
            </div>
            <div className="flex space-x-2">
              <span className="border border-gray-400 px-2 py-1 text-xs">Theme</span>
              <span className="border border-gray-400 px-2 py-1 text-xs">Sign In</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Homepage Wireframe */}
      <Card className="border-2 border-dashed border-blue-400">
        <CardHeader>
          <CardTitle className="text-center text-blue-600">HOMEPAGE LAYOUT</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Hero Section */}
          <div className="border-2 border-dashed border-blue-300 p-4">
            <div className="text-center mb-4">
              <Badge className="bg-blue-100 text-blue-800">HERO SECTION</Badge>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="h-4 bg-gray-300 rounded"></div>
                <div className="h-8 bg-gray-400 rounded"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="flex space-x-2 mt-4">
                  <div className="h-8 bg-orange-300 rounded px-4 flex items-center text-xs">CTA Button 1</div>
                  <div className="h-8 bg-gray-300 rounded px-4 flex items-center text-xs">CTA Button 2</div>
                </div>
                <div className="grid grid-cols-4 gap-2 mt-4">
                  <div className="h-12 bg-orange-100 rounded text-xs flex items-center justify-center">भारतीयम्</div>
                  <div className="h-12 bg-red-100 rounded text-xs flex items-center justify-center">हेरिटेज</div>
                  <div className="h-12 bg-blue-100 rounded text-xs flex items-center justify-center">धरोहर</div>
                  <div className="h-12 bg-purple-100 rounded text-xs flex items-center justify-center">संगम</div>
                </div>
              </div>
              <div className="h-64 bg-gradient-to-br from-orange-200 to-red-200 rounded flex items-center justify-center">
                <span className="text-sm">HERO IMAGE</span>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="border-2 border-dashed border-blue-300 p-4">
            <div className="text-center mb-4">
              <Badge className="bg-blue-100 text-blue-800">FEATURES SECTION</Badge>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                "Bhartiyam AI Chatbot",
                "HeritageBazzar Marketplace",
                "Dharohar TV Learning",
                "Sangam Community",
                "Authenticity Assurance",
                "Modern Relevance",
                "Economic Impact",
                "Cultural Preservation",
              ].map((feature, i) => (
                <div key={i} className="border border-gray-300 p-3 rounded">
                  <div className="w-8 h-8 bg-gray-300 rounded mb-2"></div>
                  <div className="h-4 bg-gray-400 rounded mb-1"></div>
                  <div className="h-3 bg-gray-300 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <div className="border-2 border-dashed border-blue-300 p-4">
            <div className="text-center mb-4">
              <Badge className="bg-blue-100 text-blue-800">STATS SECTION</Badge>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {["1,200+ Artisans", "500+ Topics", "25,000+ Members", "300+ Videos"].map((stat, i) => (
                <div key={i} className="text-center border border-gray-300 p-3 rounded">
                  <div className="h-6 bg-orange-300 rounded mb-2"></div>
                  <div className="h-3 bg-gray-300 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Platform Sections Grid */}
      <div className="grid grid-cols-2 gap-6">
        {/* Bhartiyam AI Wireframe */}
        <Card className="border-2 border-dashed border-orange-400">
          <CardHeader>
            <CardTitle className="text-center text-orange-600">BHARTIYAM AI PAGE</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Header */}
            <div className="border border-orange-300 p-3 rounded">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <div className="w-6 h-6 bg-orange-300 rounded-full"></div>
                <span className="text-sm font-bold">Bhartiyam AI Assistant</span>
              </div>
              <div className="h-3 bg-gray-300 rounded mb-2"></div>
              <div className="h-6 bg-green-200 rounded text-xs flex items-center justify-center">API Status</div>
            </div>

            {/* Verified Sources */}
            <div className="border border-orange-300 p-3 rounded">
              <div className="text-xs mb-2">VERIFIED SOURCES:</div>
              <div className="grid grid-cols-3 gap-2">
                {["Rigveda", "Bhagavad Gita", "Ramayana", "Mahabharata", "Yajurveda", "Atharvaveda"].map((text, i) => (
                  <div key={i} className="h-8 bg-green-100 rounded text-xs flex items-center justify-center">
                    {text}
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Interface */}
            <div className="border border-orange-300 p-3 rounded">
              <div className="text-xs mb-2">CHAT INTERFACE:</div>
              <div className="space-y-2">
                <div className="h-4 bg-blue-200 rounded w-3/4 ml-auto"></div>
                <div className="h-6 bg-orange-200 rounded w-4/5"></div>
                <div className="h-4 bg-blue-200 rounded w-2/3 ml-auto"></div>
              </div>
              <div className="flex mt-3">
                <div className="flex-1 h-8 bg-gray-200 rounded-l"></div>
                <div className="h-8 bg-orange-300 rounded-r px-3 flex items-center text-xs">Send</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* HeritageBazzar Wireframe */}
        <Card className="border-2 border-dashed border-green-400">
          <CardHeader>
            <CardTitle className="text-center text-green-600">HERITAGEBAZZAR PAGE</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Header */}
            <div className="border border-green-300 p-3 rounded">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <div className="w-6 h-6 bg-green-300 rounded-full"></div>
                <span className="text-sm font-bold">HeritageBazzar</span>
              </div>
              <div className="h-3 bg-gray-300 rounded mb-2"></div>
              <div className="h-6 bg-green-200 rounded text-xs flex items-center justify-center">
                Fair Trade Certified
              </div>
            </div>

            {/* Categories */}
            <div className="border border-green-300 p-3 rounded">
              <div className="text-xs mb-2">CATEGORIES:</div>
              <div className="flex flex-wrap gap-1">
                {["Textiles", "Art", "Books", "Handicrafts", "Fair Trade"].map((cat, i) => (
                  <div key={i} className="h-6 bg-gray-200 rounded px-2 text-xs flex items-center">
                    {cat}
                  </div>
                ))}
              </div>
            </div>

            {/* Product Grid */}
            <div className="border border-green-300 p-3 rounded">
              <div className="text-xs mb-2">PRODUCT GRID:</div>
              <div className="grid grid-cols-2 gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="border border-gray-300 rounded p-2">
                    <div className="h-16 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 bg-gray-400 rounded mb-1"></div>
                    <div className="h-2 bg-gray-300 rounded mb-1"></div>
                    <div className="h-4 bg-green-300 rounded text-xs flex items-center justify-center">Buy</div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Dharohar TV Wireframe */}
        <Card className="border-2 border-dashed border-purple-400">
          <CardHeader>
            <CardTitle className="text-center text-purple-600">DHAROHAR TV PAGE</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Header */}
            <div className="border border-purple-300 p-3 rounded">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <div className="w-6 h-6 bg-purple-300 rounded-full"></div>
                <span className="text-sm font-bold">Dharohar TV</span>
              </div>
              <div className="h-3 bg-gray-300 rounded mb-2"></div>
              <div className="h-6 bg-purple-200 rounded text-xs flex items-center justify-center">Expert Verified</div>
            </div>

            {/* Categories */}
            <div className="border border-purple-300 p-3 rounded">
              <div className="text-xs mb-2">VIDEO CATEGORIES:</div>
              <div className="flex flex-wrap gap-1">
                {["Festivals", "Music", "Dance", "Spirituality", "Verified"].map((cat, i) => (
                  <div key={i} className="h-6 bg-gray-200 rounded px-2 text-xs flex items-center">
                    {cat}
                  </div>
                ))}
              </div>
            </div>

            {/* Video Grid */}
            <div className="border border-purple-300 p-3 rounded">
              <div className="text-xs mb-2">VIDEO GRID:</div>
              <div className="grid grid-cols-2 gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="border border-gray-300 rounded p-2">
                    <div className="h-16 bg-gray-200 rounded mb-2 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs">▶</div>
                      </div>
                    </div>
                    <div className="h-3 bg-gray-400 rounded mb-1"></div>
                    <div className="h-2 bg-gray-300 rounded mb-1"></div>
                    <div className="h-4 bg-purple-300 rounded text-xs flex items-center justify-center">Watch</div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sangam Community Wireframe */}
        <Card className="border-2 border-dashed border-red-400">
          <CardHeader>
            <CardTitle className="text-center text-red-600">SANGAM COMMUNITY PAGE</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Header */}
            <div className="border border-red-300 p-3 rounded">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <div className="w-6 h-6 bg-red-300 rounded-full"></div>
                <span className="text-sm font-bold">Sangam Expert Network</span>
              </div>
              <div className="h-3 bg-gray-300 rounded mb-2"></div>
              <div className="h-6 bg-red-200 rounded text-xs flex items-center justify-center">
                550+ Verified Experts
              </div>
            </div>

            {/* Tabs */}
            <div className="border border-red-300 p-3 rounded">
              <div className="text-xs mb-2">NAVIGATION TABS:</div>
              <div className="grid grid-cols-4 gap-1">
                {["Experts", "Discussions", "Verification", "Collaboration"].map((tab, i) => (
                  <div key={i} className="h-6 bg-gray-200 rounded text-xs flex items-center justify-center">
                    {tab}
                  </div>
                ))}
              </div>
            </div>

            {/* Content Area */}
            <div className="border border-red-300 p-3 rounded">
              <div className="text-xs mb-2">EXPERT PROFILES:</div>
              <div className="space-y-2">
                {[1, 2].map((i) => (
                  <div key={i} className="border border-gray-300 rounded p-2">
                    <div className="flex space-x-2">
                      <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                      <div className="flex-1">
                        <div className="h-3 bg-gray-400 rounded mb-1"></div>
                        <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                      </div>
                      <div className="w-4 h-4 bg-blue-300 rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer Wireframe */}
      <Card className="border-2 border-dashed border-gray-400">
        <CardHeader>
          <CardTitle className="text-center">FOOTER</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="h-4 bg-gray-400 rounded w-1/2"></div>
              <div className="h-3 bg-gray-300 rounded"></div>
              <div className="h-3 bg-gray-300 rounded w-3/4"></div>
              <div className="flex space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-6 h-6 bg-gray-300 rounded"></div>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-400 rounded w-2/3"></div>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-3 bg-gray-300 rounded w-3/4"></div>
              ))}
            </div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-400 rounded w-2/3"></div>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-3 bg-gray-300 rounded w-3/4"></div>
              ))}
            </div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-400 rounded w-2/3"></div>
              <div className="h-3 bg-gray-300 rounded"></div>
              <div className="flex">
                <div className="flex-1 h-6 bg-gray-200 rounded-l"></div>
                <div className="h-6 bg-orange-300 rounded-r px-2 flex items-center text-xs">Subscribe</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Platform Architecture Overview */}
      <Card className="border-2 border-dashed border-indigo-400">
        <CardHeader>
          <CardTitle className="text-center text-indigo-600">PLATFORM ARCHITECTURE OVERVIEW</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="text-center">
              <div className="inline-block border-2 border-indigo-400 rounded-lg p-4">
                <div className="font-bold mb-2">BHARTIYAM HERITAGE PLATFORM</div>
                <div className="text-sm text-gray-600">Comprehensive Indian Heritage Ecosystem</div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4">
              <div className="text-center">
                <div className="border-2 border-orange-400 rounded-lg p-3 mb-2">
                  <div className="font-semibold text-orange-600">Bhartiyam AI</div>
                  <div className="text-xs">Verified Sources</div>
                  <div className="text-xs">Primary Literature</div>
                  <div className="text-xs">Bilingual Support</div>
                </div>
                <div className="text-xs text-gray-600">AI Chatbot</div>
              </div>

              <div className="text-center">
                <div className="border-2 border-green-400 rounded-lg p-3 mb-2">
                  <div className="font-semibold text-green-600">HeritageBazzar</div>
                  <div className="text-xs">Fair Trade</div>
                  <div className="text-xs">Rural Economy</div>
                  <div className="text-xs">Verified Artisans</div>
                </div>
                <div className="text-xs text-gray-600">Marketplace</div>
              </div>

              <div className="text-center">
                <div className="border-2 border-purple-400 rounded-lg p-3 mb-2">
                  <div className="font-semibold text-purple-600">Dharohar TV</div>
                  <div className="text-xs">Cultural Docs</div>
                  <div className="text-xs">Expert Verified</div>
                  <div className="text-xs">Video Learning</div>
                </div>
                <div className="text-xs text-gray-600">Learning Platform</div>
              </div>

              <div className="text-center">
                <div className="border-2 border-red-400 rounded-lg p-3 mb-2">
                  <div className="font-semibold text-red-600">Sangam</div>
                  <div className="text-xs">Expert Network</div>
                  <div className="text-xs">Verified Members</div>
                  <div className="text-xs">Collaboration</div>
                </div>
                <div className="text-xs text-gray-600">Community</div>
              </div>
            </div>

            <div className="text-center mt-6">
              <div className="inline-block border border-gray-400 rounded-lg p-3">
                <div className="font-semibold mb-2">CORE OBJECTIVES ACHIEVED</div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>✓ Primary Source Verification</div>
                  <div>✓ Rural Economy Support</div>
                  <div>✓ Cultural Documentation</div>
                  <div>✓ Expert Network</div>
                  <div>✓ Modern Accessibility</div>
                  <div>✓ Economic Impact</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
