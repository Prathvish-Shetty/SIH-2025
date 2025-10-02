import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Users, Star, Video, Shield } from "lucide-react"

const videos = [
  {
    id: 1,
    title: "Authentic Diwali Celebration: Complete Traditional Guide",
    description:
      "Learn the traditional way to celebrate the festival of lights from verified cultural experts, including authentic rangoli patterns and puja rituals.",
    thumbnail: "/diwali-rangoli-diyas.png",
    duration: "15:30",
    views: "125K",
    rating: 4.8,
    category: "Festivals",
    instructor: "Pandit Ramesh Sharma",
    verified: true,
  },
  {
    id: 2,
    title: "Ganesh Chaturthi: Primary Source Traditions",
    description:
      "Discover the authentic significance of Lord Ganesha's festival based on primary texts and learn traditional puja methods.",
    thumbnail: "/ganesh-chaturthi-puja.png",
    duration: "12:45",
    views: "89K",
    rating: 4.9,
    category: "Festivals",
    instructor: "Dr. Meera Kulkarni",
    verified: true,
  },
  {
    id: 3,
    title: "Classical Indian Music: Authentic Ragas from Primary Sources",
    description:
      "Introduction to ragas in Indian classical music based on ancient treatises and their authentic emotional significance.",
    thumbnail: "/indian-classical-music.png",
    duration: "20:15",
    views: "67K",
    rating: 4.7,
    category: "Music",
    instructor: "Ustad Ahmed Khan",
    verified: true,
  },
  {
    id: 4,
    title: "Vedic Yoga and Meditation: Ancient Practices",
    description:
      "Learn traditional forms of yoga and meditation as described in authentic Vedic texts and primary sources.",
    thumbnail: "/indian-scholar.png",
    duration: "18:20",
    views: "156K",
    rating: 4.9,
    category: "Spirituality",
    instructor: "Swami Ananda",
    verified: true,
  },
]

const categories = ["All", "Festivals", "Music", "Dance", "Spirituality", "Language", "Art", "Cooking", "Verified Only"]

export default function DharoharTVPage() {
  return (
    <div className="container mx-auto px-8 py-8">
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg font-devanagari">ध</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold">Dharohar TV</h1>
            <Video className="h-6 w-6 text-purple-600" />
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Curated video platform hosting pre-recorded tutorials, workshops, and festival documentation showcasing
            India's traditions, practices, and heritage from verified cultural experts.
          </p>
          <div className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300">
            <Shield className="w-4 h-4 mr-2" />
            All Content Verified by Cultural Experts
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((category) => (
            <Badge
              key={category}
              variant="outline"
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Videos Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <Card key={video.id} className="group hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative">
                <img
                  src={video.thumbnail || "/placeholder.svg"}
                  alt={video.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <Button size="icon" className="bg-white/90 hover:bg-white text-black rounded-full">
                    <Play className="h-6 w-6 ml-1" />
                  </Button>
                </div>
                <Badge className="absolute bottom-2 right-2 bg-black/70 text-white">{video.duration}</Badge>
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  <Badge className="bg-purple-600" variant="secondary">
                    {video.category}
                  </Badge>
                  {video.verified && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      <Shield className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>
              </div>

              <CardHeader className="pb-2">
                <CardTitle className="text-lg line-clamp-2 group-hover:text-primary cursor-pointer">
                  {video.title}
                </CardTitle>
                <CardDescription className="line-clamp-2">{video.description}</CardDescription>
              </CardHeader>

              <CardContent className="pt-0 space-y-3">
                <div className="text-sm text-muted-foreground">
                  by <span className="font-medium">{video.instructor}</span>
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Users className="h-3 w-3" />
                      <span>{video.views} views</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span>{video.rating}</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  <Play className="h-4 w-4 mr-2" />
                  Watch Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Cultural Impact */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-center mb-6">Cultural Documentation Impact</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-purple-600">300+</div>
              <div className="text-sm text-muted-foreground">Verified Tutorials</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">50+</div>
              <div className="text-sm text-muted-foreground">Cultural Experts</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">25+</div>
              <div className="text-sm text-muted-foreground">Festivals Documented</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">100%</div>
              <div className="text-sm text-muted-foreground">Authenticity Verified</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
