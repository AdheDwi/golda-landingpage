import type { Metadata } from "next"
import "./globals.css"
import "swiper/css"
import { baseMetadata } from "@/lib/metadata"
import { ThemeProvider } from "@/components/theme-provider"
import AbTestingProvider from "@/components/abtesting-provider"
import { Inter, Playfair_Display } from "next/font/google"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = baseMetadata

export const viewport = {
  maximumScale: 1, // Disable auto-zoom on mobile Safari
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} min-h-screen bg-cream font-sans antialiased text-espresso`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <AbTestingProvider>{children}</AbTestingProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
