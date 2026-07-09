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

  const zigY = useTransform(scrollYProgress, [0, 1], ['-60vh', '30vh'])

  const words = TEXT.split(' ')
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
        overflow:       'hidden',
      }}>

        {/* Red wave string — slides down on scroll */}
        <motion.svg
          viewBox="0 0 1440 700"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{
            position:      'absolute',
            left:          0,
            right:         0,
            top:           '-20%',
            width:         '100%',
            height:        '140%',
            y:             zigY,
            opacity:       0.32,
            pointerEvents: 'none',
            zIndex:        0,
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

        <p style={{
          position:      'relative',
          zIndex:        1,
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
