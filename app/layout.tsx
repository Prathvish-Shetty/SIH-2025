import type React from "react"
import type { Metadata } from "next"
import { Inter, Noto_Sans_Devanagari } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/layout/navbar"
import Footer from "@/components/layout/footer"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
})

export const metadata: Metadata = {
  title: "Bhartiyam - Indian Heritage Platform",
  description:
    "Comprehensive platform featuring Bhartiyam AI chatbot, HeritageBazzar marketplace, Dharohar TV learning platform, and Sangam community for preserving and promoting Indian heritage.",
  keywords:
    "Bhartiyam, HeritageBazzar, Dharohar TV, Sangam, Indian heritage, AI chatbot, artisan marketplace, cultural learning, verified community",
  authors: [{ name: "Bhartiyam Heritage Team" }],
  openGraph: {
    title: "Bhartiyam - Indian Heritage Platform",
    description: "Your gateway to authentic Indian heritage and culture",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${devanagari.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
