'use client'

import { motion, useReducedMotion } from 'framer-motion'

const PHOTO =
  'https://framerusercontent.com/images/haSjyjpt7FyCjJUBvXtmzCMSEQg.png'

const COLOR_BG      = '#0a0a0a'
const COLOR_HEADING = '#dedede'
const COLOR_BODY    = 'rgba(222,222,222,0.55)'
const COLOR_DIM     = 'rgba(222,222,222,0.35)'

const easeOut = [0.22, 1, 0.36, 1] as const

export default function About() {
  const reduce = useReducedMotion()

  return (
    <section
      id="about"
      style={{
        background:          COLOR_BG,
        minHeight:           '100vh',
        display:             'grid',
        gridTemplateColumns: '1fr auto 1fr',
        alignItems:          'center',
        gap:                 'clamp(24px, 4vw, 64px)',
        padding:             'clamp(40px, 8vh, 100px) clamp(24px, 5vw, 80px)',
        position:            'relative',
        overflow:            'hidden',
      }}
    >
      {/* ── Left col ───────────────────────────────────────────────── */}
      <motion.div
        initial={reduce ? false : { opacity: 0, x: -32 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: easeOut }}
        viewport={{ once: true, margin: '-10%' }}
        style={{ display: 'flex', flexDirection: 'column', gap: 24 }}
      >
        <span
          style={{
            fontFamily:    'var(--font-druk), Impact, "Arial Black", sans-serif',
            fontSize:      'clamp(3rem, 9vw, 9rem)',
            fontWeight:    900,
            letterSpacing: '-0.04em',
            lineHeight:    0.85,
            color:         COLOR_HEADING,
            display:       'block',
          }}
        >
          Hey!
        </span>

        <p
          style={{
            fontFamily: 'var(--font-n27), sans-serif',
            fontSize:   'clamp(0.95rem, 1.4vw, 1.25rem)',
            fontWeight: 500,
            lineHeight: 1.6,
            color:      COLOR_BODY,
            maxWidth:   360,
            margin:     0,
          }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Sed do eiusmod tempor incididunt ut labore et dolore magna
          aliqua ut enim ad minim.
        </p>
      </motion.div>

      {/* ── Center — the landing card ──────────────────────────────── */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: -80, scale: 0.88 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: easeOut, delay: 0.1 }}
        viewport={{ once: true, margin: '-5%' }}
        style={{
          width:        'clamp(200px, 26vw, 400px)',
          aspectRatio:  '400 / 456',
          borderRadius: 20,
          overflow:     'hidden',
          boxShadow:    '0 40px 100px rgba(0,0,0,0.9)',
          flexShrink:   0,
        }}
      >
        <img
          src={PHOTO}
          alt="Portrait"
          draggable={false}
          style={{
            width:          '100%',
            height:         '100%',
            objectFit:      'cover',
            objectPosition: 'center top',
            display:        'block',
          }}
        />
      </motion.div>

      {/* ── Right col ──────────────────────────────────────────────── */}
      <motion.div
        initial={reduce ? false : { opacity: 0, x: 32 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: easeOut, delay: 0.15 }}
        viewport={{ once: true, margin: '-10%' }}
        style={{ display: 'flex', flexDirection: 'column', gap: 28 }}
      >
        <p
          style={{
            fontFamily: 'var(--font-n27), sans-serif',
            fontSize:   'clamp(0.95rem, 1.4vw, 1.25rem)',
            fontWeight: 500,
            lineHeight: 1.65,
            color:      COLOR_BODY,
            maxWidth:   380,
            margin:     0,
          }}
        >
          Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua ut
          enim ad minim veniam quis nostrud.
        </p>

        <p
          style={{
            fontFamily: 'var(--font-n27), sans-serif',
            fontSize:   'clamp(0.95rem, 1.4vw, 1.25rem)',
            fontWeight: 500,
            lineHeight: 1.65,
            color:      COLOR_BODY,
            maxWidth:   380,
            margin:     0,
          }}
        >
          Quis autem vel eum iure reprehenderit qui in ea voluptate
          velit esse quam nihil molestiae consequatur vel illum.
        </p>

        {/* CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <a
            href="#contact"
            style={{
              fontFamily:     'var(--font-n27), sans-serif',
              fontSize:       'clamp(0.85rem, 1.1vw, 1rem)',
              fontWeight:     600,
              letterSpacing:  '0.08em',
              textTransform:  'uppercase',
              color:          COLOR_DIM,
              textDecoration: 'none',
              transition:     'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = COLOR_HEADING)}
            onMouseLeave={e => (e.currentTarget.style.color = COLOR_DIM)}
          >
            Get Started
          </a>
          <div
            style={{
              width:          32,
              height:         32,
              borderRadius:   '50%',
              border:         `1px solid ${COLOR_DIM}`,
              display:        'flex',
              alignItems:     'center',
              justifyContent: 'center',
              color:          COLOR_DIM,
              fontSize:       14,
              flexShrink:     0,
            }}
          >
            ↗
          </div>
        </div>
      </motion.div>
    </section>
  )
}
