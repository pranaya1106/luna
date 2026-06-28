'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'

const TEXT =
  'From idea to launch. Clean, scalable digital products built to move fast, stay simple, and perform in real-world use — driven by clarity, structured systems, and intentional design.'

function Word({
  word,
  progress,
  start,
  end,
}: {
  word:     string
  progress: MotionValue<number>
  start:    number
  end:      number
}) {
  const opacity = useTransform(progress, [start, end], [0.12, 1])
  return (
    <motion.span style={{ opacity, display: 'inline' }}>
      {word}{' '}
    </motion.span>
  )
}

export default function Tagline() {
  // Outer section is 250vh — gives 150vh of scroll travel while the
  // sticky inner shell stays pinned, so every word has room to fully
  // illuminate before the section exits the viewport.
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const words = TEXT.split(' ')
  // Spread evenly across 0 → 1; each word has a +4-word overlap window
  // so adjacent words blend instead of snapping.
  const step = 1 / words.length

  return (
    <section
      ref={sectionRef}
      style={{ height: '250vh', position: 'relative', background: '#000' }}
    >
      {/* Sticky shell — stays in view for the full scroll travel */}
      <div style={{
        position:       'sticky',
        top:            0,
        height:         '100vh',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        padding:        '0 clamp(24px, 8vw, 140px)',
      }}>
        <p style={{
          fontFamily:    'var(--font-n27), sans-serif',
          fontSize:      'clamp(1.35rem, 2.8vw, 3.2rem)',
          fontWeight:    500,
          lineHeight:    1.55,
          letterSpacing: '-0.01em',
          color:         '#dedede',
          maxWidth:      '860px',
          textAlign:     'center',
          margin:        0,
        }}>
          {words.map((word, i) => (
            <Word
              key={i}
              word={word}
              progress={scrollYProgress}
              start={i * step}
              end={Math.min((i + 4) * step, 1)}
            />
          ))}
        </p>
      </div>
    </section>
  )
}
