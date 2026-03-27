"use client"

import { motion } from "framer-motion"
import { ShieldCheck, Box, Leaf, Droplet, Coffee, Zap } from "lucide-react"

export default function WhyGolda() {
  const features = [
    {
      name: "No Preservatives",
      description: "Crafted naturally without artificial additives for pure taste.",
      icon: ShieldCheck,
    },
    {
      name: "Aseptic Packaging",
      description: "Sealed perfectly to preserve the rich coffee aroma and freshness.",
      icon: Box,
    },
    {
      name: "Real Cane Sugar",
      description: "Sweetened naturally with 100% pure, real cane sugar.",
      icon: Leaf,
    },
    {
      name: "Belgian Milk",
      description: "Infused with smooth, creamy, high-quality Belgian milk.",
      icon: Droplet,
    },
    {
      name: "Brazilian Beans",
      description: "Sourced from the finest, world-renowned Brazilian coffee beans.",
      icon: Coffee,
    },
    {
      name: "Stronger Coffee Ratio",
      description: "A bolder, richer espresso kick to awaken your senses.",
      icon: Zap,
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  }

  return (
    <section className="bg-espresso py-24 text-cream lg:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <div className="mb-6 h-px w-20 bg-gold"></div>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-cream sm:text-5xl lg:text-5xl">
            Why Choose GOLDA
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mx-auto grid max-w-6xl grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.name}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group flex flex-col items-center text-center transition-transform"
            >
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-cream/5 text-gold transition-colors duration-300 group-hover:bg-gold/10">
                <feature.icon className="h-10 w-10 stroke-[1.5]" />
              </div>
              <h3 className="mb-3 font-serif text-xl font-semibold text-cream">
                {feature.name}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-latte">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
