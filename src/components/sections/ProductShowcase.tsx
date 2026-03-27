"use client"

import { motion } from "framer-motion"

export default function ProductShowcase() {
  const products = [
    {
      name: "Dolce Latte",
      badge: "Gold Standard Latte",
      description: "Brazilian beans, Belgian milk, pure cane sugar.",
      price: "Rp 3.000 / 200ml",
    },
    {
      name: "Cappuccino",
      badge: "Gold Italian Roast",
      description: "Caramelized roast, low acidity, silky foam texture.",
      price: "Rp 3.000 / 200ml",
    },
  ]

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.8,
        ease: "easeOut" as const,
      },
    }),
  }

  return (
    <section id="products" className="relative overflow-hidden bg-espresso py-24 text-cream lg:py-32">
      <div className="bg-noise absolute inset-0 z-0 h-full w-full opacity-10 mix-blend-overlay"></div>

      <div className="container relative z-10 mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <div className="mb-6 h-px w-20 bg-gold"></div>
          <h2 className="font-serif text-4xl font-bold tracking-tight text-cream sm:text-5xl lg:text-6xl">
            Our Signatures
          </h2>
          <p className="mt-4 max-w-xl font-sans text-lg text-latte">
            Two distinct blends. One uncompromising standard.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 md:grid-cols-2 lg:gap-16">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ scale: 1.02 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-gold/20 bg-espresso transition-shadow hover:shadow-[0_0_30px_rgba(200,137,42,0.3)]"
            >
              {/* Abstract Product Visual Placeholder */}
              <div className="relative flex h-64 w-full items-center justify-center overflow-hidden bg-white/5 p-8 sm:h-80">
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-transparent z-10"></div>
                
                {/* Simulated coffee swirl / glow instead of generic images */}
                <div className="absolute h-40 w-40 rounded-full bg-gold opacity-20 blur-2xl filter group-hover:bg-gold/40 group-hover:scale-125 transition-all duration-700 ease-out"></div>
                
                <h3 className="relative z-20 font-serif text-3xl font-bold text-cream/90 group-hover:text-gold transition-colors duration-300">
                  {product.name}
                </h3>
              </div>

              <div className="flex flex-1 flex-col p-8 sm:p-10">
                <span className="mb-3 inline-block self-start rounded bg-gold/20 px-3 py-1 font-sans text-xs font-bold uppercase tracking-widest text-gold backdrop-blur-sm">
                  {product.badge}
                </span>

                <h4 className="mb-4 font-serif text-2xl font-bold text-cream">
                  {product.name}
                </h4>

                <p className="mb-8 font-sans text-latte leading-relaxed flex-1">
                  {product.description}
                </p>

                <div className="mt-auto border-t border-gold/20 pt-6 flex items-center justify-between">
                  <span className="font-sans text-lg font-medium text-cream">
                    {product.price}
                  </span>
                  
                  <button className="flex items-center justify-center rounded-full bg-gold/10 p-3 text-gold transition-colors group-hover:bg-gold group-hover:text-espresso">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
