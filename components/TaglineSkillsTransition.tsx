'use client'

import { useRef, ReactNode } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'

const TEXT =
  'From idea to launch. Clean, scalable digital products built to move fast, stay simple, and perform in real-world use — driven by clarity, structured systems, and intentional design.'

function Word({
  word,
  progress,
  start,
  end,
}: {
  word: string
  progress: MotionValue<number>
  start: number
  end: number
}) {
  const opacity = useTransform(progress, [start, end], [0.12, 1])
  return <motion.span style={{ opacity, display: 'inline' }}>{word}{' '}</motion.span>
}

// ─── scroll constants ────────────────────────────────────────────
// Total height: 560vh
//   0   → 0.52 : Tagline word-reveal
//   0.57→ 0.77 : horizontal slide (Tagline exits left, Skills enters right)
//   0.77→ 1.0  : Skills in view (~130vh of interaction time)
const TOTAL_VH   = 560
const REVEAL_END = 0.52
const SLIDE_IN   = 0.57
const SLIDE_OUT  = 0.77

export default function TaglineSkillsTransition({ skills }: { skills: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // Word reveal
  const words = TEXT.split(' ')
  const step  = REVEAL_END / words.length

  // Wave parallax
  const zigY = useTransform(scrollYProgress, [0, REVEAL_END], ['-55vh', '28vh'])

  // Horizontal slide
  const taglineX = useTransform(scrollYProgress, [SLIDE_IN, SLIDE_OUT], ['0%', '-100%'])
  const skillsX  = useTransform(scrollYProgress, [SLIDE_IN, SLIDE_OUT], ['100%', '0%'])

  return (
    <div
      ref={containerRef}
      style={{ height: `${TOTAL_VH}vh`, position: 'relative' }}
    >
      {/* ── Sticky viewport ── */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        {/* PANEL 1 — Tagline (exits left) */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            background: '#000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 clamp(24px, 8vw, 140px)',
            x: taglineX,
            zIndex: 1,
          }}
        >
          {/* Red wave */}
          <motion.svg
            viewBox="0 0 1440 700"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              y: zigY,
              opacity: 0.32,
              pointerEvents: 'none',
            }}
          >
            <path
              d="M -80,350 C 60,80 220,80 360,350 C 500,620 660,620 800,350 C 940,80 1100,80 1240,350 C 1380,620 1460,620 1520,350"
              fill="none"
              stroke="#E50914"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>

          <p
            style={{
              position: 'relative',
              zIndex: 1,
              fontFamily: 'var(--font-n27), sans-serif',
              fontSize: 'clamp(1.35rem, 2.8vw, 3.2rem)',
              fontWeight: 500,
              lineHeight: 1.55,
              letterSpacing: '-0.01em',
              color: '#dedede',
              maxWidth: '860px',
              textAlign: 'center',
              margin: 0,
            }}
          >
            {words.map((word, i) => (
              <Word
                key={i}
                word={word}
                progress={scrollYProgress}
                start={i * step}
                end={Math.min((i + 4) * step, REVEAL_END)}
              />
            ))}
          </p>
        </motion.div>

        {/* PANEL 2 — Skills (enters from right) */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            x: skillsX,
            zIndex: 2,
          }}
        >
          {skills}
        </motion.div>
      </div>
    </div>
  )
}
