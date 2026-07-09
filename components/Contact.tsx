'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

// Pre-computed line widths per column — avoids random() during render
const LINE_DATA = [
  [85, 45, 92, 68, 78, 55, 88, 72, 60, 90, 65, 80, 50, 88, 72, 62],
  [70, 88, 58, 95, 72, 65, 82, 78, 90, 55, 80, 68, 88, 60, 75, 85],
  [92, 58, 80, 65, 88, 75, 60, 90, 72, 85, 55, 78, 95, 62, 88, 70],
  [62, 90, 72, 88, 55, 78, 92, 60, 80, 68, 75, 88, 58, 70, 85, 90],
  [78, 60, 90, 75, 85, 55, 92, 68, 80, 72, 88, 62, 78, 85, 58, 70],
  [88, 72, 65, 92, 78, 85, 58, 72, 90, 68, 55, 80, 88, 70, 65, 90],
  [58, 85, 72, 88, 62, 90, 78, 60, 92, 75, 80, 55, 65, 88, 70, 78],
  [75, 90, 55, 80, 88, 62, 92, 72, 78, 85, 58, 90, 72, 65, 88, 62],
]

function LineGrid() {
  const ref = useRef<HTMLDivElement>(null)
  const [mouseX, setMouseX] = useState<number | null>(null)

  const intensity = (colIdx: number) => {
    if (mouseX === null || !ref.current) return 0
    const colW = ref.current.clientWidth / LINE_DATA.length
    const dist = Math.abs(mouseX - (colIdx + 0.5) * colW)
    return Math.max(0, 1 - dist / (colW * 2.4))
  }

  return (
    <div
      ref={ref}
      onMouseMove={e => {
        if (!ref.current) return
        setMouseX(e.clientX - ref.current.getBoundingClientRect().left)
      }}
      onMouseLeave={() => setMouseX(null)}
      style={{
        display: 'flex',
        gap: 'clamp(0.6rem, 1.4vw, 1.4rem)',
        paddingTop: '1.2rem',
        paddingBottom: 'clamp(2rem, 4vw, 3.5rem)',
        cursor: 'crosshair',
      }}
    >
      {LINE_DATA.map((lines, ci) => {
        const ity = intensity(ci)
        return (
          <div
            key={ci}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: `${3 + ity * 10}px`,
              transition: 'gap 0.22s ease',
            }}
          >
            {lines.map((w, li) => (
              <div
                key={li}
                style={{
                  height: 1,
                  width: `${w}%`,
                  background: `rgba(255,255,255,${0.07 + ity * 0.22})`,
                  transition: 'background 0.22s ease',
                }}
              />
            ))}
          </div>
        )
      })}
    </div>
  )
}

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        background: '#000',
        borderTop: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      {/* ── Main content ── */}
      <div
        style={{
          padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 4vw, 4rem)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '3rem',
        }}
      >
        {/* Left: heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: 'var(--font-n27), sans-serif',
            fontSize: 'clamp(2.2rem, 6vw, 6.5rem)',
            fontWeight: 500,
            letterSpacing: '-0.02em',
            lineHeight: 0.95,
            color: 'rgba(222,222,222,0.92)',
            textTransform: 'uppercase',
            margin: 0,
          }}
        >
          Ready to<br />Build<br />Something?
        </motion.h2>

        {/* Right: CTA + info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', minWidth: '260px' }}
        >
          {/* CTA link */}
          <a
            href="mailto:pranayasri.malthum@gmail.com"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.8rem',
              fontFamily: 'var(--font-n27), sans-serif',
              fontSize: 'clamp(0.72rem, 1vw, 0.88rem)',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.65)',
              textDecoration: 'none',
              borderBottom: '1px solid rgba(255,255,255,0.22)',
              paddingBottom: '0.7rem',
              transition: 'color 0.3s ease, border-color 0.3s ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLAnchorElement).style.color = '#fff'
              ;(e.currentTarget as HTMLAnchorElement).style.borderColor = '#E50914'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.65)'
              ;(e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.22)'
            }}
          >
            Start a Collaboration
            <span style={{ fontSize: '1.1em' }}>→</span>
          </a>

          {/* Contact + Social grid */}
          <div style={{ display: 'flex', gap: 'clamp(2rem, 4vw, 4rem)', flexWrap: 'wrap' }}>
            {/* Business enquiry */}
            <div>
              <p style={{
                fontFamily: 'var(--font-n27), sans-serif',
                fontSize: 'clamp(0.55rem, 0.8vw, 0.7rem)',
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.25)',
                margin: '0 0 0.65rem',
              }}>
                Business Enquiry
              </p>
              <p style={{
                fontFamily: 'var(--font-n27), sans-serif',
                fontSize: 'clamp(0.7rem, 0.95vw, 0.85rem)',
                color: 'rgba(255,255,255,0.5)',
                margin: '0 0 0.25rem',
                letterSpacing: '0.01em',
              }}>
                E. pranayasri.malthum@gmail.com
              </p>
            </div>

            {/* Social */}
            <div>
              <p style={{
                fontFamily: 'var(--font-n27), sans-serif',
                fontSize: 'clamp(0.55rem, 0.8vw, 0.7rem)',
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.25)',
                margin: '0 0 0.65rem',
              }}>
                Social
              </p>
              {[
                { label: 'GitHub',   href: 'https://github.com/pranaya1106' },
                { label: 'LinkedIn', href: 'https://linkedin.com/in/pranaya-sri-malthum-b097a1324' },
                { label: 'Twitter',  href: '#' },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-n27), sans-serif',
                    fontSize: 'clamp(0.7rem, 0.95vw, 0.85rem)',
                    color: 'rgba(255,255,255,0.5)',
                    margin: '0 0 0.2rem',
                    textDecoration: 'none',
                    transition: 'color 0.25s ease',
                  }}
                  onMouseEnter={e => ((e.target as HTMLElement).style.color = '#fff')}
                  onMouseLeave={e => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.5)')}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  )
}
