"use client"

import { motion } from "framer-motion"

export default function WhereToBuy() {
  return (
    <section className="relative overflow-hidden bg-cream py-32 lg:py-48">
      {/* Decorative Watermark G */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none opacity-5">
        <span className="font-serif text-[400px] leading-none text-espresso sm:text-[600px] lg:text-[800px]">
          G
        </span>
      </div>

      <div className="container relative z-10 mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto flex max-w-2xl flex-col items-center"
        >
          <div className="mb-8 h-px w-16 bg-gold"></div>
          
          <h2 className="mb-12 font-serif text-4xl font-bold tracking-tight text-espresso sm:text-5xl lg:text-6xl">
            Find GOLDA <br className="hidden sm:block" /> Near You
          </h2>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full border border-espresso/10 bg-white px-8 py-4 font-sans text-sm font-semibold tracking-wide text-espresso shadow-sm transition-all hover:border-gold hover:text-gold sm:px-10"
            >
              Indomaret
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full border border-espresso/10 bg-white px-8 py-4 font-sans text-sm font-semibold tracking-wide text-espresso shadow-sm transition-all hover:border-gold hover:text-gold sm:px-10"
            >
              Alfamart
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full border border-gold/50 bg-gold px-8 py-4 font-sans text-sm font-semibold tracking-wide text-white shadow-sm transition-all hover:bg-espresso hover:text-gold sm:px-10"
            >
              Tokopedia
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
