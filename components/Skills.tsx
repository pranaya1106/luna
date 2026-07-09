'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const CATEGORIES = [
  {
    num: '01',
    label: 'Programming &\nFundamentals',
    skills: ['C', 'Python', 'Java', 'Problem Solving', 'DSA', 'OOP', 'DBMS', 'Operating Systems'],
    bg: 'rgba(222,222,222,0.72)',
  },
  {
    num: '02',
    label: 'Web &\nFrontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'WordPress', 'MySQL'],
    bg: '#E50914',
  },
  {
    num: '03',
    label: 'AI &\nData',
    skills: ['NumPy', 'Pandas', 'R', 'Prompt Engineering', 'Claude', 'MCPs', 'Generative AI', 'AI-Assisted Dev'],
    bg: 'rgba(222,222,222,0.72)',
  },
  {
    num: '04',
    label: 'Dev\nTools',
    skills: ['Git', 'GitHub', 'Figma', 'CLI Tools', 'VS Code', 'Vercel'],
    bg: '#E50914',
  },
]

const H = 'clamp(480px, 68vh, 780px)'

export default function Skills() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section
      id="skills"
      className="skills-section"
      style={{
        background: '#000',
        display: 'flex',
        flexDirection: 'column',
        borderTop: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <style>{`
        @media (max-width: 680px) {
          .skills-section { flex-direction: column !important; }
          .skills-left  { width: 100% !important; height: auto !important; min-height: 0 !important; flex-direction: row !important; align-items: flex-end !important; justify-content: space-between !important; border-right: none !important; border-bottom: 1px solid rgba(255,255,255,0.08) !important; }
          .skills-strip { flex-direction: column !important; height: auto !important; }
          .skills-card  { flex: none !important; height: 72px; transition: height 0.55s cubic-bezier(0.22,1,0.36,1) !important; }
          .skills-card.is-active { height: 360px !important; }
        }
      `}</style>

      {/* ── Row: left panel + cards ── */}
      <div style={{ display: 'flex', flex: 1 }}>

      {/* ── Left panel: heading ── */}
      <div
        className="skills-left"
        style={{
          width: 'clamp(300px, 48vw, 660px)',
          height: H,
          flexShrink: 0,
          overflow: 'hidden',
          borderRight: '1px solid rgba(255,255,255,0.08)',
          padding: 'clamp(1.5rem, 2.5vw, 2.5rem) clamp(1rem, 1.8vw, 1.8rem)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-druk), Impact, "Arial Black", sans-serif',
            fontSize: 'clamp(3rem, 9vw, 7.5rem)',
            fontWeight: 900,
            letterSpacing: '-0.04em',
            lineHeight: 0.85,
            color: 'rgba(222,222,222,0.92)',
            textTransform: 'uppercase',
            textAlign: 'left',
            margin: 0,
          }}
        >
          Skills
        </h2>

        {/* Middle: description + stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(1.2rem, 2vw, 1.8rem)' }}>
          <p
            style={{
              fontFamily: 'var(--font-n27), sans-serif',
              fontSize: 'clamp(0.78rem, 1.1vw, 0.95rem)',
              fontWeight: 400,
              lineHeight: 1.7,
              color: 'rgba(255,255,255,0.38)',
              margin: 0,
              maxWidth: '30ch',
            }}
          >
            Languages, frameworks, and tools built up through coursework, projects, and a lot of late nights.
          </p>

          <div style={{ display: 'flex', gap: 'clamp(1.2rem, 2.5vw, 2.5rem)' }}>
            {[['04', 'Categories'], ['30+', 'Technologies']].map(([num, label]) => (
              <div key={label}>
                <p
                  style={{
                    fontFamily: 'var(--font-druk), Impact, sans-serif',
                    fontSize: 'clamp(1.2rem, 2vw, 1.8rem)',
                    fontWeight: 900,
                    letterSpacing: '-0.04em',
                    color: 'rgba(222,222,222,0.7)',
                    margin: '0 0 0.15rem',
                    lineHeight: 1,
                  }}
                >
                  {num}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-n27), sans-serif',
                    fontSize: 'clamp(0.58rem, 0.8vw, 0.7rem)',
                    fontWeight: 500,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.22)',
                    margin: 0,
                  }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <span
          style={{
            fontFamily: 'var(--font-n27), sans-serif',
            fontSize: 'clamp(0.58rem, 0.85vw, 0.75rem)',
            fontWeight: 500,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.25)',
          }}
        >
          Tech stack
        </span>
      </div>

      {/* ── Right: accordion card strip ── */}
      <div
        className="skills-strip"
        style={{ flex: 1, display: 'flex', height: H, overflow: 'hidden' }}
        onMouseLeave={() => setActive(null)}
      >
        {CATEGORIES.map((cat, i) => {
          const isActive = active === i
          const isAnyActive = active !== null

          return (
            <div
              key={cat.num}
              className={`skills-card${isActive ? ' is-active' : ''}`}
              onMouseEnter={() => setActive(i)}
              style={{
                position: 'relative',
                flex: isActive ? 5 : isAnyActive ? 0.52 : 1,
                overflow: 'hidden',
                cursor: 'pointer',
                borderRight: i < 3 ? '1px solid rgba(0,0,0,0.1)' : 'none',
                background: cat.bg,
                transition: 'flex 0.62s cubic-bezier(0.22, 1, 0.36, 1)',
                minWidth: 0,
              }}
            >
              {/* ── Collapsed: rotated label ── */}
              <motion.div
                animate={{ opacity: isActive ? 0 : 1 }}
                transition={{ duration: 0.16 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'none',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-druk), Impact, sans-serif',
                    fontSize: 'clamp(0.72rem, 1.2vw, 1rem)',
                    fontWeight: 900,
                    letterSpacing: '0.02em',
                    textTransform: 'uppercase',
                    color: 'rgba(0,0,0,0.45)',
                    transform: 'rotate(-90deg)',
                    whiteSpace: 'nowrap',
                    userSelect: 'none',
                  }}
                >
                  {cat.label.replace('\n', ' ')}
                </span>
              </motion.div>

              {/* ── Collapsed: number ── */}
              <motion.div
                animate={{ opacity: isActive ? 0 : 1 }}
                transition={{ duration: 0.16 }}
                style={{
                  position: 'absolute',
                  bottom: 'clamp(1rem, 2.2vw, 1.8rem)',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  fontFamily: 'var(--font-druk), Impact, sans-serif',
                  fontSize: 'clamp(0.55rem, 0.95vw, 0.78rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.01em',
                  color: 'rgba(0,0,0,0.2)',
                  pointerEvents: 'none',
                  userSelect: 'none',
                }}
              >
                {cat.num}
              </motion.div>

              {/* ── Expanded content ── */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, x: 28 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1], delay: 0.13 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      padding: 'clamp(1.8rem, 3.2vw, 2.8rem) clamp(1.5rem, 2.6vw, 2.6rem)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    {/* Top: label + skills */}
                    <div>
                      <p
                        style={{
                          fontFamily: 'var(--font-druk), Impact, sans-serif',
                          fontSize: 'clamp(1rem, 2.2vw, 2.2rem)',
                          fontWeight: 900,
                          letterSpacing: '-0.03em',
                          lineHeight: 0.88,
                          color: '#000',
                          textTransform: 'uppercase',
                          margin: '0 0 clamp(1.2rem, 2.5vw, 2.2rem)',
                          whiteSpace: 'pre-line',
                        }}
                      >
                        {cat.label}
                      </p>

                      <div
                        style={{
                          height: 1,
                          background: 'rgba(0,0,0,0.18)',
                          marginBottom: 'clamp(0.9rem, 1.6vw, 1.3rem)',
                        }}
                      />

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(0.25rem, 0.45vw, 0.38rem)' }}>
                        {cat.skills.map((skill, si) => (
                          <motion.div
                            key={skill}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: 0.24 + si * 0.04,
                              duration: 0.24,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                          >
                            <span
                              style={{
                                fontFamily: 'var(--font-n27), sans-serif',
                                fontSize: '0.62em',
                                color: 'rgba(0,0,0,0.32)',
                                lineHeight: 1,
                              }}
                            >
                              —
                            </span>
                            <span
                              style={{
                                fontFamily: 'var(--font-n27), sans-serif',
                                fontSize: 'clamp(0.76rem, 1.25vw, 1rem)',
                                fontWeight: 500,
                                color: 'rgba(0,0,0,0.82)',
                                letterSpacing: '0.01em',
                                lineHeight: 1.2,
                              }}
                            >
                              {skill}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom: watermark number */}
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.08, duration: 0.4 }}
                      style={{
                        fontFamily: 'var(--font-druk), Impact, sans-serif',
                        fontSize: 'clamp(3.5rem, 8.5vw, 7.5rem)',
                        fontWeight: 900,
                        letterSpacing: '-0.05em',
                        color: 'rgba(0,0,0,0.1)',
                        margin: 0,
                        lineHeight: 1,
                      }}
                    >
                      {cat.num}
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>

      </div>{/* end row wrapper */}
    </section>
  )
}
