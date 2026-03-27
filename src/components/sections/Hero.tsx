"use client"

import { motion } from "framer-motion"

export default function Hero() {
  const handleScroll = () => {
    const productSection = document.getElementById("products")
    if (productSection) {
      productSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-espresso text-cream">
      {/* Noise Filter Overlay */}
      <div className="bg-noise absolute inset-0 z-0 h-full w-full opacity-30 mix-blend-overlay"></div>

      {/* Abstract Fluid Graphic */}
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 90, 0],
            borderRadius: ["40%", "50%", "30%", "40%"],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-1/4 -right-1/4 h-[800px] w-[800px] bg-gold opacity-20 blur-3xl filter"
        ></motion.div>
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, -90, 0],
            borderRadius: ["30%", "40%", "50%", "30%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-1/4 -left-1/4 h-[600px] w-[600px] bg-latte opacity-10 blur-3xl filter"
        ></motion.div>
      </div>

      <div className="container relative z-10 mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center gap-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="mb-4 h-px w-24 bg-gold"
          ></motion.div>
          <h1 className="font-serif text-5xl font-bold tracking-tight text-cream sm:text-7xl lg:text-8xl">
            The Perfect Blend
          </h1>
          <p className="mx-auto max-w-2xl font-sans text-lg text-latte sm:text-xl lg:text-2xl">
            Brazilian Coffee. Belgian Milk. <br className="hidden sm:block" />
            <span className="font-semibold text-gold">Zero Compromise.</span>
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleScroll}
            className="mt-8 rounded-full border border-gold/50 bg-gold/10 px-8 py-4 font-sans text-sm font-medium tracking-wide text-gold backdrop-blur-sm transition-colors hover:bg-gold hover:text-espresso sm:text-base"
          >
            Discover GOLDA
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
