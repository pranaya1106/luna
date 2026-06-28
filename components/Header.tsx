'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import ScrambleText from './ScrambleText'

export default function Header() {
  const [isDark, setIsDark] = useState(true)

  return (
    <motion.header
      className="relative bg-black overflow-visible"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
    >
      {/* Name - Static, no functionality */}
      <div className="px-4 md:px-6 lg:px-8 pt-4 md:pt-6 pb-2">
        <h1
          className="font-display font-black uppercase text-brand-red whitespace-nowrap"
          style={{
            fontSize: 'clamp(2rem, 9.5vw, 14rem)',
            letterSpacing: '-0.04em',
            lineHeight: '0.85',
            pointerEvents: 'none',
          }}
        >
          PRANAYA SRI
        </h1>
      </div>

      {/* Navigation */}
      <nav className="px-4 md:px-6 lg:px-8 pb-4 md:pb-6">
        <div className="flex items-center justify-between">
          {/* Left: Main Navigation */}
          <ul className="flex items-center gap-6 md:gap-8 lg:gap-12">
            <li>
              <ScrambleText
                text="ABOUT"
                href="#about"
                className="font-sans text-[10px] md:text-xs tracking-widest uppercase font-bold"
              />
            </li>
            <li>
              <ScrambleText
                text="SKILLS"
                href="#skills"
                className="font-sans text-[10px] md:text-xs tracking-widest uppercase font-bold"
              />
            </li>
            <li>
              <ScrambleText
                text="PROJECTS"
                href="#projects"
                className="font-sans text-[10px] md:text-xs tracking-widest uppercase font-bold"
              />
            </li>
            <li>
              <ScrambleText
                text="EXPERIENCE"
                href="#experience"
                className="font-sans text-[10px] md:text-xs tracking-widest uppercase font-bold"
              />
            </li>
            <li>
              <ScrambleText
                text="CONTACT"
                href="#contact"
                className="font-sans text-[10px] md:text-xs tracking-widest uppercase font-bold"
              />
            </li>
          </ul>

          {/* Right: Theme Toggle & Hire Me Button */}
          <div className="flex items-center gap-4 md:gap-6">
            {/* Theme Toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="text-brand-red hover:opacity-70 transition-opacity"
              aria-label="Toggle theme"
            >
              <svg 
                className="w-5 h-5 md:w-6 md:h-6" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                {isDark ? (
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" 
                  />
                ) : (
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" 
                  />
                )}
              </svg>
            </button>

            {/* Hire Me Button */}
            <ScrambleText
              text="HIRE ME"
              href="#hire"
              className="px-4 md:px-6 py-2 md:py-2.5 bg-brand-red font-sans text-[10px] md:text-xs tracking-widest uppercase font-bold rounded inline-block"
            />
          </div>
        </div>
      </nav>
    </motion.header>
  )
}
