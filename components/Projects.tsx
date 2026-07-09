'use client'

import { useRef, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

const PROJECTS = [
  { name: 'Local Cart – E-Commerce Platform',        category: 'WordPress Development' },
  { name: 'Churn Prediction & Analytics Platform',   category: 'Machine Learning',       href: 'https://churn-prediction-umber.vercel.app/' },
  { name: 'Hospital Resource Forecasting Agent',      category: 'AI Workflows · Hackathon' },
  { name: 'MLRIT Institutional Website',              category: 'Next.js & TypeScript',   href: 'https://mlrit-final-two.vercel.app/' },
]

function ProjectRow({ name, category, href, index }: { name: string; category: string; href?: string; index: number }) {
  const [hovered, setHovered] = useState(false)
  const ref = useRef<HTMLDivElement & HTMLAnchorElement>(null)

  const tx = useSpring(0, { stiffness: 200, damping: 25, mass: 0.5 })
  const ty = useSpring(0, { stiffness: 200, damping: 25, mass: 0.5 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    tx.set((e.clientX - (rect.left + rect.width / 2)) * 0.05)
    ty.set((e.clientY - (rect.top  + rect.height / 2)) * 0.15)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    tx.set(0)
    ty.set(0)
  }

  const Wrapper = (href ? motion.a : motion.div) as typeof motion.div
  const linkProps = href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <Wrapper
      ref={ref}
      {...linkProps}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: 'block',
        width: '100%',
        position: 'relative',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        padding: 'clamp(1.25rem, 2.5vw, 2rem) clamp(1rem, 3vw, 2rem)',
        overflow: 'hidden',
        cursor: 'pointer',
        textDecoration: 'none',
        boxSizing: 'border-box',
      }}
    >
      {/* Hover fill */}
      <motion.div
        aria-hidden
        style={{
          position: 'absolute', inset: 0,
          backgroundColor: '#E50914',
          scaleX: hovered ? 1 : 0,
          originX: 0,
        }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Row content */}
      <motion.div
        style={{
          x: tx, y: ty,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 'clamp(0.75rem, 2vw, 1.5rem)', flexWrap: 'wrap' }}>
          <span style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontStyle: 'italic',
            fontSize: 'clamp(1.5rem, 3.5vw, 4rem)',
            fontWeight: 400,
            letterSpacing: '-0.02em',
            lineHeight: 1,
            color: hovered ? '#000' : 'rgba(240,235,220,0.9)',
            transition: 'color 0.3s ease',
          }}>
            {name}
          </span>
          <span style={{
            fontFamily: 'var(--font-n27), sans-serif',
            fontSize: 'clamp(0.65rem, 0.9vw, 0.8rem)',
            fontWeight: 500,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: hovered ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.3)',
            transition: 'color 0.3s ease',
          }}>
            {category}
          </span>
        </div>

        <span style={{
          fontFamily: 'Georgia, serif',
          fontSize: 'clamp(1.25rem, 2.5vw, 2.5rem)',
          color: hovered ? '#000' : 'rgba(240,235,220,0.9)',
          transition: 'color 0.3s ease',
          lineHeight: 1,
          flexShrink: 0,
        }}>
          →
        </span>
      </motion.div>
    </Wrapper>
  )
}

export default function Projects() {
  return (
    <section id="projects" style={{ background: '#000', paddingTop: 'clamp(3rem, 6vw, 6rem)', paddingBottom: 'clamp(4rem, 8vw, 8rem)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          padding: 'clamp(3rem, 6vw, 6rem) clamp(1rem, 3vw, 2rem) clamp(1.5rem, 3vw, 2.5rem)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
        }}
      >
        <h2 style={{
          fontFamily: 'var(--font-druk), Impact, "Arial Black", sans-serif',
          fontSize: 'clamp(2rem, 6vw, 7rem)',
          fontWeight: 900,
          letterSpacing: '-0.04em',
          lineHeight: 0.85,
          color: 'rgba(222,222,222,0.9)',
          textTransform: 'uppercase',
          margin: 0,
        }}>
          Projects
        </h2>
        <span style={{
          fontFamily: 'var(--font-n27), sans-serif',
          fontSize: 'clamp(0.7rem, 1vw, 0.85rem)',
          fontWeight: 500,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.3)',
        }}>
          Selected work
        </span>
      </motion.div>

      {/* Project rows */}
      <div>
        {PROJECTS.map((p, i) => (
          <ProjectRow key={p.name} name={p.name} category={p.category} href={p.href} index={i} />
        ))}
      </div>
    </section>
  )
}
