'use client'

import { useRef, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export default function StartProject() {
  const [hovered, setHovered] = useState(false)
  const containerRef = useRef<HTMLAnchorElement>(null)

  const tx = useSpring(0, { stiffness: 200, damping: 25, mass: 0.5 })
  const ty = useSpring(0, { stiffness: 200, damping: 25, mass: 0.5 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    tx.set((e.clientX - cx) * 0.06)
    ty.set((e.clientY - cy) * 0.18)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    tx.set(0)
    ty.set(0)
  }

  return (
    <a
      ref={containerRef}
      href="#contact"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      style={{
        display: 'block',
        position: 'relative',
        padding: 'clamp(1.5rem, 3vw, 2.5rem) clamp(1rem, 3vw, 2rem)',
        borderTop: '1px solid rgba(255,255,255,0.15)',
        borderBottom: '1px solid rgba(255,255,255,0.15)',
        textDecoration: 'none',
        overflow: 'hidden',
        cursor: 'pointer',
      }}
    >
      {/* Left-to-right fill on hover */}
      <motion.div
        aria-hidden
        style={{
          position: 'absolute', inset: 0,
          backgroundColor: '#E50914',
          scaleX: hovered ? 1 : 0,
          originX: 0,
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Content */}
      <motion.div
        style={{ x: tx, y: ty, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
      >
        <span style={{
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontStyle: 'italic',
          fontSize: 'clamp(2rem, 5vw, 5rem)',
          fontWeight: 400,
          letterSpacing: '-0.02em',
          lineHeight: 1,
          color: hovered ? '#000' : 'rgba(240,235,220,0.9)',
          transition: 'color 0.35s ease',
        }}>
          Churn Prediction System
        </span>

        <span style={{
          fontFamily: 'Georgia, serif',
          fontSize: 'clamp(1.5rem, 3vw, 3rem)',
          color: hovered ? '#000' : 'rgba(240,235,220,0.9)',
          transition: 'color 0.35s ease',
          lineHeight: 1,
        }}>
          →
        </span>
      </motion.div>
    </a>
  )
}
