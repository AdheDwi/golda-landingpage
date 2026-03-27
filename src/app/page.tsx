import type { Metadata } from "next"
import Hero from "@/components/sections/Hero"
import BrandStory from "@/components/sections/BrandStory"
import ProductShowcase from "@/components/sections/ProductShowcase"
import WhyGolda from "@/components/sections/WhyGolda"
import Testimonial from "@/components/sections/Testimonial"
import WhereToBuy from "@/components/sections/WhereToBuy"
import Footer from "@/components/sections/Footer"

export const metadata: Metadata = {
  title: "GOLDA Coffee | The Perfect Blend",
  description: "Brazilian Coffee. Belgian Milk. Zero Compromise. Discover GOLDA - the luxury ready-to-drink coffee experience.",
}

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-cream font-sans text-espresso selection:bg-gold/30 selection:text-espresso">
      <Hero />
      <BrandStory />
      <ProductShowcase />
      <WhyGolda />
      <Testimonial />
      <WhereToBuy />
      <Footer />
    </main>
  )
}
