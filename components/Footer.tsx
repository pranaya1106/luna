'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <motion.footer
      className="px-4 md:px-8 py-12 md:py-16 border-t border-white/10"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-[1800px] mx-auto">
        {/* Big name — moved here from the header */}
        <h2
          className="font-display font-black uppercase text-brand-red whitespace-nowrap"
          style={{
            fontSize: 'clamp(2rem, 9.5vw, 14rem)',
            letterSpacing: '-0.04em',
            lineHeight: '0.85',
          }}
        >
          PRANAYA SRI
        </h2>
      </div>
    </motion.footer>
  )
}
