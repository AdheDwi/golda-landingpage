"use client"

import { motion } from "framer-motion"

export default function Testimonial() {
  return (
    <section className="bg-latte/10 py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <div className="mb-10 h-px w-20 bg-gold"></div>
          
          <div className="relative">
            <span className="absolute -top-10 -left-6 font-serif text-8xl text-gold/20 sm:-left-12 sm:-top-16 sm:text-[120px]">
              &ldquo;
            </span>
            <blockquote className="relative z-10 font-serif text-3xl leading-relaxed font-normal text-espresso sm:text-4xl lg:text-5xl lg:leading-snug">
              Every day requires the perfect energy to keep going. With GOLDA, balancing work and passion feels effortless because of its perfect blend.
            </blockquote>
          </div>

          <div className="mt-12 flex flex-col items-center">
            <span className="mb-2 font-sans text-xs font-bold uppercase tracking-widest text-gold">
              Ambassador
            </span>
            <cite className="font-serif text-xl font-medium not-italic text-espresso sm:text-2xl">
              Aaliyah Massaid
            </cite>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
