'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScrambleText from './ScrambleText'

const NAV_ITEMS = [
  { label: 'ABOUT',      href: '#about' },
  { label: 'SKILLS',     href: '#skills' },
  { label: 'PROJECTS',   href: '#projects' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'CONTACT',    href: '#contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [time, setTime] = useState('')
  const [pillVisible, setPillVisible] = useState(true)

  useEffect(() => {
    const tick = () => {
      setTime(new Date().toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit', minute: '2-digit', second: '2-digit',
        hour12: false,
      }))
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const projects = document.getElementById('projects')
      if (!projects) return
      const { top } = projects.getBoundingClientRect()
      setPillVisible(top > window.innerHeight * 0.6)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* ── Fixed floating pill ── */}
      <div style={{
        position: 'fixed', top: '1.5rem',
        left: 0, right: 0,
        display: 'flex', justifyContent: 'center',
        zIndex: 300, pointerEvents: 'none',
      }}>
        <motion.div
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: pillVisible ? 0 : -80, opacity: pillVisible ? 1 : 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: pillVisible ? 0.4 : 0 }}
          onMouseEnter={() => setMenuOpen(true)}
          onMouseLeave={() => setMenuOpen(false)}
          style={{ pointerEvents: 'auto', position: 'relative', display: 'flex', alignItems: 'center' }}
        >
          {/* Pill */}
          <button
            aria-expanded={menuOpen}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              gap: '3rem',
              background: '#E50914', borderRadius: '999px', border: 'none',
              padding: '0.6rem 0.6rem 0.6rem 1.8rem',
              minWidth: '480px',
              cursor: 'pointer', outline: 'none',
              boxShadow: '0 4px 28px rgba(229,9,20,0.4)',
            }}
          >
            <span style={{
              fontFamily: 'var(--font-druk), Impact, "Arial Black", sans-serif',
              fontSize: '1rem', fontWeight: 900,
              letterSpacing: '-0.02em', textTransform: 'uppercase',
              color: '#fff', userSelect: 'none',
            }}>
              PRANAYA SRI
            </span>
            <span style={{
              width: 42, height: 42, borderRadius: '12px',
              background: 'rgba(0,0,0,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontSize: '1.2rem', letterSpacing: '0.05em',
              flexShrink: 0,
            }}>···</span>
          </button>

          {/* Dropdown — to the RIGHT of the pill */}
          <div style={{ position: 'absolute', left: 'calc(100% + 0.75rem)', top: '50%', transform: 'translateY(-20%)' }}>
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    background: '#111',
                    borderRadius: '18px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    padding: '0.5rem',
                    display: 'flex', flexDirection: 'column', gap: '0.1rem',
                    minWidth: '180px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
                  }}
                >
                  {NAV_ITEMS.map((item, i) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.16 }}
                      onClick={() => setMenuOpen(false)}
                      style={{ borderRadius: '12px', overflow: 'hidden' }}
                    >
                      <ScrambleText
                        text={item.label}
                        href={item.href}
                        className="font-sans text-[10px] tracking-widest uppercase font-bold px-5 py-2.5 block"
                      />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* ── Static info strip — pushes Hero down ── */}
      <motion.header
        className="bg-black"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        style={{ paddingTop: '5.5rem' }}
      >
        <div className="px-4 md:px-6 lg:px-8 py-3 border-b border-white/10 flex items-center justify-between">
          <span className="font-sans text-[10px] md:text-xs tracking-widest uppercase text-white/40">
            Hyderabad, IN
          </span>

          <div className="flex items-center gap-5 md:gap-7">
            {[
              { label: 'GitHub',   href: 'https://github.com/pranaya1106' },
              { label: 'LinkedIn', href: 'https://linkedin.com/in/pranaya-sri-malthum-b097a1324' },
              { label: 'Twitter',  href: 'https://twitter.com/pranaya1106' },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-[10px] md:text-xs tracking-widest uppercase text-white/40 hover:text-brand-red transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </div>

          <span className="font-sans text-[10px] md:text-xs tracking-widest uppercase text-white/40 tabular-nums">
            {time}
          </span>
        </div>
      </motion.header>
    </>
  )
}
