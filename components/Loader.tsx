'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface LoaderProps {
  onComplete: () => void
}

const EASE = [0.22, 1, 0.36, 1] as const
const MERGE_DURATION = 0.6

export default function Loader({ onComplete }: LoaderProps) {
  const [startAnimation, setStartAnimation] = useState(false)
  const [progress, setProgress] = useState(0)
  const [merged, setMerged] = useState(false)
  const [numberWidth, setNumberWidth] = useState<number | null>(null)
  const [gapPx, setGapPx] = useState<number | null>(null)
  const numberRef = useRef<HTMLDivElement>(null)
  const nameRowRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    // Start animation after small delay
    const timer = setTimeout(() => {
      setStartAnimation(true)
    }, 300)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Animate progress from 0 to 100
    if (startAnimation) {
      const duration = shouldReduceMotion ? 1000 : 3000
      const steps = 100
      const stepDuration = duration / steps

      let currentProgress = 0
      const interval = setInterval(() => {
        currentProgress += 1
        setProgress(currentProgress)

        if (currentProgress >= 100) {
          clearInterval(interval)
          // Brief pause at 100%, then merge the two names together before completing
          setTimeout(() => {
            // Lock in the number's current width and the row's current gap as
            // real pixel values first, so the collapse tweens from a concrete
            // number instead of jumping from an unmeasured 'auto'/undefined
            if (numberRef.current) {
              setNumberWidth(numberRef.current.getBoundingClientRect().width)
            }
            if (nameRowRef.current) {
              setGapPx(parseFloat(getComputedStyle(nameRowRef.current).columnGap) || 0)
            }
            requestAnimationFrame(() => setMerged(true))
            setTimeout(() => {
              onComplete()
            }, shouldReduceMotion ? 300 : MERGE_DURATION * 1000 + 100)
          }, 300)
        }
      }, stepDuration)

      return () => clearInterval(interval)
    }
  }, [startAnimation, onComplete, shouldReduceMotion])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0.3 : 0.8,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
    exit: {
      opacity: 0,
      y: -100,
      transition: {
        duration: shouldReduceMotion ? 0.3 : 1.2,
        ease: [0.65, 0, 0.35, 1],
      },
    },
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black"
      variants={containerVariants}
      initial="hidden"
      animate={startAnimation ? 'visible' : 'hidden'}
      exit="exit"
      key="loader"
    >
      {/* Top Text - Tagline */}
      <motion.div
        className="w-full pt-8 md:pt-12 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-sans text-xs md:text-sm tracking-ultra-wide uppercase text-white/50">
          Building Intelligent Digital Experiences
        </p>
      </motion.div>

      {/* Main Content - Name and Progress */}
      <div className="flex-1 flex items-center justify-center w-full px-8">
        <motion.div
          ref={nameRowRef}
          animate={{ gap: merged ? 0 : gapPx ?? undefined }}
          transition={{ duration: MERGE_DURATION, ease: EASE }}
          className="flex items-center justify-center gap-6 md:gap-12 lg:gap-16"
        >
          {/* First Name */}
          <motion.h1
            className="font-display font-normal uppercase text-brand-red whitespace-nowrap"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            style={{
              fontStretch: 'ultra-expanded',
              transform: 'scaleX(2) scaleY(0.7)',
              transformOrigin: 'center',
              letterSpacing: '-0.15em',
              fontSize: '2.5rem',
              fontWeight: 400
            }}
          >
            PRANAYA
          </motion.h1>

          {/* Progress Percentage — width collapses to 0 in lockstep with the gap above */}
          <motion.div
            ref={numberRef}
            className="font-sans text-xl md:text-2xl lg:text-3xl font-normal text-white/90"
            style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}
            initial={{ opacity: 0 }}
            animate={{
              opacity: merged ? 0 : 1,
              width: merged ? 0 : numberWidth ?? 'auto',
            }}
            transition={
              merged
                ? { duration: MERGE_DURATION, ease: EASE }
                : { opacity: { duration: 0.6, delay: 0.5, ease: EASE } }
            }
          >
            {progress}%
          </motion.div>

          {/* Last Name */}
          <motion.h1
            className="font-display font-normal uppercase text-brand-red whitespace-nowrap"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            style={{
              fontStretch: 'ultra-expanded',
              transform: 'scaleX(2) scaleY(0.7)',
              transformOrigin: 'center',
              letterSpacing: '-0.15em',
              fontSize: '2.5rem',
              fontWeight: 400
            }}
          >
            SRI
          </motion.h1>
        </motion.div>
      </div>

      {/* Bottom Navigation */}
      <motion.div
        className="w-full px-8 pb-8 flex items-center justify-between"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Left: Categories */}
        <div className="flex items-center gap-4 md:gap-6 lg:gap-8">
          <span className="font-sans text-xs md:text-sm tracking-wider uppercase text-white/70">
            ALL
          </span>
          <span className="text-white/30">/</span>
          <span className="font-sans text-xs md:text-sm tracking-wider uppercase text-white/40">
            PROJECTS
          </span>
          <span className="text-white/30">/</span>
          <span className="font-sans text-xs md:text-sm tracking-wider uppercase text-white/40">
            EXPERIENCE
          </span>
          <span className="text-white/30">/</span>
          <span className="font-sans text-xs md:text-sm tracking-wider uppercase text-white/40">
            SKILLS
          </span>
          <span className="text-white/30">/</span>
          <span className="font-sans text-xs md:text-sm tracking-wider uppercase text-white/40">
            ABOUT
          </span>
        </div>

        {/* Right: REC Indicator */}
        <div className="flex items-center gap-2">
          <motion.div
            className="w-2.5 h-2.5 rounded-full bg-brand-red"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span className="font-sans text-xs md:text-sm tracking-widest uppercase text-white font-bold">
            REC
          </span>
        </div>
      </motion.div>
    </motion.div>
  )
}
