"use client"

import { motion } from "framer-motion"

export default function BrandStory() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  }

  return (
    <section className="relative overflow-hidden bg-cream py-24 text-espresso lg:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mx-auto grid max-w-6xl grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24"
        >
          {/* Left Column - Quote */}
          <motion.div variants={itemVariants} className="flex flex-col justify-center">
            <div className="mb-8 h-px w-16 bg-gold"></div>
            <h2 className="font-serif text-3xl leading-snug font-medium sm:text-4xl lg:text-5xl lg:leading-tight">
              &ldquo;Born from the world&apos;s finest Brazilian coffee beans, crafted for those who demand more.&rdquo;
            </h2>
          </motion.div>

          {/* Right Column - Text & Stat */}
          <motion.div variants={itemVariants} className="flex flex-col justify-center gap-10">
            <p className="font-sans text-lg leading-relaxed text-espresso/80">
              GOLDA isn&apos;t just another ready-to-drink coffee. We source premium Brazilian beans known for their rich, chocolatey notes and combine them with smooth Belgian milk. The result is the perfect blend—a luxurious coffee experience available wherever your active lifestyle takes you.
            </p>

            <div className="border-l-2 border-gold pl-6">
              <span className="mb-2 block font-serif text-4xl font-bold text-gold sm:text-5xl">
                40.5%
              </span>
              <p className="font-sans font-medium tracking-wide text-espresso text-sm uppercase">
                RTD coffee growth in Indonesia (2012–2017)
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
