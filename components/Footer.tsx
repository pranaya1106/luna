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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Column */}
          <div className="space-y-6">
            <p className="font-sans text-xs md:text-sm tracking-wider uppercase text-white/70 max-w-2xl leading-relaxed">
              Building intelligent digital experiences through AI engineering, full stack development, and thoughtful design.
            </p>
            <p className="font-sans text-xs tracking-widest uppercase text-brand-red font-bold">
              ©2026 / All rights reserved
            </p>
          </div>

          {/* Right Column */}
          <div className="flex flex-col md:items-end space-y-4">
            <a
              href="mailto:hello@pranayasri.com"
              className="font-sans text-xs tracking-widest uppercase text-brand-red font-bold hover:opacity-70 transition-opacity"
            >
              hello@pranayasri.com
            </a>
            <div className="flex gap-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs tracking-widest uppercase text-brand-red font-bold hover:opacity-70 transition-opacity"
              >
                Github
              </a>
              <span className="text-brand-red">⏤</span>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs tracking-widest uppercase text-brand-red font-bold hover:opacity-70 transition-opacity"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
