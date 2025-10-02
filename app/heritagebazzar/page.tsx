import { Suspense } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Heart, Shield, Verified } from "lucide-react"

// Use existing images in /public
const products = [
  {
    id: 1,
    name: "Handwoven Banarasi Silk Saree",
    price: 15000,
    image: "/banarasi-silk-saree.png",
    artisan: "Rajesh Kumar",
    location: "Varanasi, UP",
    rating: 4.8,
    category: "Textiles",
    verified: true,
    fairTrade: true,
  },
  {
    id: 2,
    name: "Madhubani Painting - Ganesha",
    price: 2500,
    image: "/madhubani-ganesha.png",
    artisan: "Sita Devi",
    location: "Madhubani, Bihar",
    rating: 4.9,
    category: "Art",
    verified: true,
    fairTrade: true,
  },
  {
    id: 3,
    name: "Bhagavad Gita (Sanskrit-Hindi)",
    price: 800,
    image: "/bhagavad-gita-sanskrit-hindi.png",
    artisan: "Gita Press",
    location: "Gorakhpur, UP",
    rating: 4.7,
    category: "Books",
    verified: true,
    fairTrade: false,
  },
  {
    id: 4,
    name: "Brass Diya Set (5 pieces)",
    price: 1200,
    image: "/traditional-brass-diyas.png",
    artisan: "Mohan Lal",
    location: "Moradabad, UP",
    rating: 4.6,
    category: "Handicrafts",
    verified: true,
    fairTrade: true,
  },
]

export default function HeritageBazzarPage() {
  return (
    <div className="container mx-auto px-8 py-8">
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg font-devanagari">हे</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold">HeritageBazzar</h1>
            <Shield className="h-6 w-6 text-green-600" />
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Fair-trade digital marketplace for indigenous artisans, promoting sustainable livelihoods and supporting the
            rural economy with authentic handicrafts and cultural products.
          </p>
          <div className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
            <Verified className="w-4 h-4 mr-2" />
            All Artisans Verified • Fair Trade Certified
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 justify-center">
          {["All", "Textiles", "Art", "Books", "Handicrafts", "Jewelry", "Pottery", "Fair Trade"].map((category) => (
            <Badge
              key={category}
              variant="outline"
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Products Grid */}
        <Suspense fallback={<div>Loading authentic products...</div>}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Button size="icon" variant="ghost" className="absolute top-2 right-2 bg-white/80 hover:bg-white">
                      <Heart className="h-4 w-4" />
                    </Button>
                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                      <Badge className="bg-green-600">{product.category}</Badge>
                      {product.verified && (
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                          <Verified className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                      {product.fairTrade && (
                        <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
                          Fair Trade
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4 space-y-3">
                  <div>
                    <CardTitle className="text-lg line-clamp-2">{product.name}</CardTitle>
                    <CardDescription className="flex items-center space-x-1 mt-1">
                      <MapPin className="h-3 w-3" />
                      <span>{product.location}</span>
                    </CardDescription>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold">₹{product.price.toLocaleString()}</span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{product.rating}</span>
                    </div>
                  </div>

                  <div className="text-sm text-muted-foreground">
                    by <span className="font-medium">{product.artisan}</span>
                  </div>

                  <Button className="w-full bg-green-600 hover:bg-green-700">Support Artisan</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </Suspense>

        {/* Impact Stats */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-center mb-6">Rural Economy Impact</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-green-600">1,200+</div>
              <div className="text-sm text-muted-foreground">Verified Artisans</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">₹2.5Cr+</div>
              <div className="text-sm text-muted-foreground">Direct Income Generated</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">500+</div>
              <div className="text-sm text-muted-foreground">Villages Supported</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">95%</div>
              <div className="text-sm text-muted-foreground">Fair Trade Certified</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
