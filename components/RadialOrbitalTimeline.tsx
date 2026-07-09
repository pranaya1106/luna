'use client'

import { useState, useEffect, useRef } from 'react'
import { ArrowRight, Link, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

interface TimelineItem {
  id: number
  title: string
  date: string
  content: string
  category: string
  icon: React.ElementType
  relatedIds: number[]
  status: 'completed' | 'in-progress' | 'pending'
  energy: number
}

interface RadialOrbitalTimelineProps {
  timelineData: TimelineItem[]
}

const STATUS_LABEL: Record<TimelineItem['status'], string> = {
  completed: 'COMPLETE',
  'in-progress': 'IN PROGRESS',
  pending: 'PENDING',
}

const STATUS_STYLE: Record<TimelineItem['status'], React.CSSProperties> = {
  completed: { background: '#E50914', color: '#fff', border: '1px solid #E50914' },
  'in-progress': { background: '#fff', color: '#000', border: '1px solid #fff' },
  pending: { background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.2)' },
}

export default function RadialOrbitalTimeline({ timelineData }: RadialOrbitalTimelineProps) {
  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>({})
  const [rotationAngle, setRotationAngle]   = useState(0)
  const [autoRotate, setAutoRotate]         = useState(true)
  const [pulseEffect, setPulseEffect]       = useState<Record<number, boolean>>({})
  const [activeNodeId, setActiveNodeId]     = useState<number | null>(null)

  const containerRef = useRef<HTMLDivElement>(null)
  const orbitRef     = useRef<HTMLDivElement>(null)
  const nodeRefs     = useRef<Record<number, HTMLDivElement | null>>({})

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === containerRef.current || e.target === orbitRef.current) {
      setExpandedItems({})
      setActiveNodeId(null)
      setPulseEffect({})
      setAutoRotate(true)
    }
  }

  const toggleItem = (id: number) => {
    setExpandedItems(prev => {
      const next: Record<number, boolean> = {}
      Object.keys(prev).forEach(k => { next[parseInt(k)] = false })
      next[id] = !prev[id]

      if (!prev[id]) {
        setActiveNodeId(id)
        setAutoRotate(false)
        const related: Record<number, boolean> = {}
        const item = timelineData.find(i => i.id === id)
        item?.relatedIds.forEach(r => { related[r] = true })
        setPulseEffect(related)
        const idx = timelineData.findIndex(i => i.id === id)
        setRotationAngle(270 - (idx / timelineData.length) * 360)
      } else {
        setActiveNodeId(null)
        setAutoRotate(true)
        setPulseEffect({})
      }
      return next
    })
  }

  useEffect(() => {
    if (!autoRotate) return
    const id = setInterval(() => {
      setRotationAngle(prev => Number(((prev + 0.3) % 360).toFixed(3)))
    }, 50)
    return () => clearInterval(id)
  }, [autoRotate])

  const calcPos = (index: number, total: number) => {
    const angle  = ((index / total) * 360 + rotationAngle) % 360
    const radian = (angle * Math.PI) / 180
    const radius = 200
    return {
      x:       radius * Math.cos(radian),
      y:       radius * Math.sin(radian),
      zIndex:  Math.round(100 + 50 * Math.cos(radian)),
      opacity: Math.max(0.4, Math.min(1, 0.4 + 0.6 * ((1 + Math.sin(radian)) / 2))),
    }
  }

  const isRelated = (id: number) => {
    if (!activeNodeId) return false
    return (timelineData.find(i => i.id === activeNodeId)?.relatedIds ?? []).includes(id)
  }

  return (
    <section
      id="experience"
      style={{ background: '#000', paddingBottom: 'clamp(4rem, 8vw, 8rem)' }}
    >
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          padding: 'clamp(3rem, 6vw, 6rem) clamp(1rem, 3vw, 2rem) clamp(1.5rem, 3vw, 2.5rem)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
        }}
      >
        <h2 style={{
          fontFamily: 'var(--font-druk), Impact, "Arial Black", sans-serif',
          fontSize: 'clamp(2rem, 6vw, 7rem)', fontWeight: 900,
          letterSpacing: '-0.04em', lineHeight: 0.85,
          color: 'rgba(222,222,222,0.9)', textTransform: 'uppercase', margin: 0,
        }}>
          Experience
        </h2>
        <span style={{
          fontFamily: 'var(--font-n27), sans-serif',
          fontSize: 'clamp(0.7rem, 1vw, 0.85rem)', fontWeight: 500,
          letterSpacing: '0.1em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.3)',
        }}>
          Timeline
        </span>
      </motion.div>

      {/* Two-column body: experience list left, orbital right */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 0,
        minHeight: 580,
      }}>

        {/* LEFT — experience entries */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            padding: 'clamp(2.5rem, 4vw, 4rem) clamp(1rem, 3vw, 2rem)',
            borderRight: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', flexDirection: 'column', gap: '2.5rem',
          }}
        >
          {/* Role 1 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <p style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: 'clamp(1.3rem, 2.4vw, 2rem)', fontWeight: 700, fontStyle: 'italic', letterSpacing: '-0.01em', color: 'rgba(222,222,222,0.9)', margin: 0 }}>
                  Technical Member
                </p>
                <p style={{ fontFamily: 'var(--font-n27), sans-serif', fontSize: 'clamp(0.85rem, 1.2vw, 1rem)', color: '#E50914', margin: '4px 0 0', letterSpacing: '0.06em', fontStyle: 'italic' }}>
                  Scope Club, MLRIT · Hyderabad, India
                </p>
              </div>
              <span style={{ fontFamily: 'monospace', fontSize: 'clamp(0.8rem, 1vw, 0.9rem)', color: 'rgba(255,255,255,0.35)', whiteSpace: 'nowrap' }}>
                Aug 2025 – Present
              </span>
            </div>
            <ul style={{ margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {[
                'Contributed to SCOPE-Codestats — React & MUI app for competitive programming tracking',
                'Ran coding sessions & technical workshops for peer learning',
              ].map((point, i) => (
                <li key={i} style={{ fontFamily: 'var(--font-n27), sans-serif', fontSize: 'clamp(0.88rem, 1.2vw, 1rem)', lineHeight: 1.6, color: 'rgba(222,222,222,0.6)', listStyle: 'none', paddingLeft: '0.9rem', borderLeft: '1px solid rgba(229,9,20,0.4)' }}>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)' }} />

          {/* Role 2 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <p style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: 'clamp(1.3rem, 2.4vw, 2rem)', fontWeight: 700, fontStyle: 'italic', letterSpacing: '-0.01em', color: 'rgba(222,222,222,0.9)', margin: 0 }}>
                  Frontend Developer
                </p>
                <p style={{ fontFamily: 'var(--font-n27), sans-serif', fontSize: 'clamp(0.85rem, 1.2vw, 1rem)', color: '#E50914', margin: '4px 0 0', letterSpacing: '0.06em', fontStyle: 'italic' }}>
                  MLRIT Institutional Website · Hyderabad, India
                </p>
              </div>
              <span style={{ fontFamily: 'monospace', fontSize: 'clamp(0.8rem, 1vw, 0.9rem)', color: 'rgba(255,255,255,0.35)', whiteSpace: 'nowrap' }}>
                Mar 2026 – Present
              </span>
            </div>
            <ul style={{ margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {[
                '50+ pages with Next.js App Router & TypeScript',
                'Animations via Framer Motion, GSAP & Lenis',
                'Reusable components for departments, research & timelines',
              ].map((point, i) => (
                <li key={i} style={{ fontFamily: 'var(--font-n27), sans-serif', fontSize: 'clamp(0.88rem, 1.2vw, 1rem)', lineHeight: 1.6, color: 'rgba(222,222,222,0.6)', listStyle: 'none', paddingLeft: '0.9rem', borderLeft: '1px solid rgba(229,9,20,0.4)' }}>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* RIGHT — orbital canvas */}
        <div
          ref={containerRef}
          onClick={handleContainerClick}
          style={{
            position: 'relative', overflow: 'hidden',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
        <div
          ref={orbitRef}
          style={{
            position: 'relative',
            width: '100%', maxWidth: 520, height: '100%', minHeight: 520,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            perspective: '1000px',
          }}
        >
          {/* Centre text */}
          <div style={{
            position: 'absolute', zIndex: 10,
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            pointerEvents: 'none',
          }}>
            <span style={{
              fontFamily: 'var(--font-druk), Impact, "Arial Black", sans-serif',
              fontSize: 'clamp(0.9rem, 1.8vw, 1.4rem)', fontWeight: 900,
              letterSpacing: '-0.02em', textTransform: 'uppercase',
              color: 'rgba(222,222,222,0.85)',
              lineHeight: 1,
            }}>How I</span>
            <span style={{
              fontFamily: 'var(--font-druk), Impact, "Arial Black", sans-serif',
              fontSize: 'clamp(0.9rem, 1.8vw, 1.4rem)', fontWeight: 900,
              letterSpacing: '-0.02em', textTransform: 'uppercase',
              color: '#E50914',
              lineHeight: 1,
            }}>Work</span>
          </div>

          {/* Orbit ring */}
          <div style={{
            position: 'absolute', width: 400, height: 400, borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.08)',
          }} />

          {/* Nodes */}
          {timelineData.map((item, index) => {
            const pos        = calcPos(index, timelineData.length)
            const expanded   = !!expandedItems[item.id]
            const related    = isRelated(item.id)
            const pulsing    = !!pulseEffect[item.id]
            const Icon       = item.icon

            return (
              <div
                key={item.id}
                ref={el => { nodeRefs.current[item.id] = el }}
                onClick={e => { e.stopPropagation(); toggleItem(item.id) }}
                style={{
                  position: 'absolute',
                  transform: `translate(${pos.x}px, ${pos.y}px)`,
                  zIndex: expanded ? 200 : pos.zIndex,
                  opacity: expanded ? 1 : pos.opacity,
                  transition: 'all 0.7s cubic-bezier(0.22,1,0.36,1)',
                  cursor: 'pointer',
                }}
              >
                {/* Glow aura */}
                <div style={{
                  position: 'absolute',
                  width:  `${item.energy * 0.5 + 40}px`,
                  height: `${item.energy * 0.5 + 40}px`,
                  left:   `-${(item.energy * 0.5) / 2}px`,
                  top:    `-${(item.energy * 0.5) / 2}px`,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(229,9,20,0.18) 0%, transparent 70%)',
                  animation: pulsing ? 'pulse 1s cubic-bezier(0.4,0,0.6,1) infinite' : 'none',
                }} />

                {/* Icon dot */}
                <div style={{
                  width: 40, height: 40, borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: expanded ? '#E50914' : related ? 'rgba(229,9,20,0.3)' : '#000',
                  border: `2px solid ${expanded ? '#E50914' : related ? '#E50914' : 'rgba(255,255,255,0.35)'}`,
                  color: expanded ? '#fff' : related ? '#E50914' : '#fff',
                  transform: expanded ? 'scale(1.5)' : 'scale(1)',
                  transition: 'all 0.3s ease',
                  boxShadow: expanded ? '0 0 20px rgba(229,9,20,0.5)' : 'none',
                }}>
                  <Icon size={16} />
                </div>

                {/* Label */}
                <div style={{
                  position: 'absolute', top: 48, left: '50%',
                  transform: `translateX(-50%) ${expanded ? 'scale(1.1)' : 'scale(1)'}`,
                  whiteSpace: 'nowrap',
                  fontFamily: 'var(--font-n27), sans-serif',
                  fontSize: '0.65rem', fontWeight: 600,
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  color: expanded ? '#fff' : 'rgba(255,255,255,0.6)',
                  transition: 'all 0.3s ease',
                }}>
                  {item.title}
                </div>

                {/* Expanded card */}
                {expanded && (
                  <div style={{
                    position: 'absolute', top: 72, left: '50%',
                    transform: 'translateX(-50%)',
                    width: 256,
                    background: 'rgba(0,0,0,0.92)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    backdropFilter: 'blur(16px)',
                    borderRadius: 2,
                    boxShadow: '0 8px 40px rgba(229,9,20,0.15)',
                    padding: '1rem',
                  }}>
                    <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', width: 1, height: 12, background: 'rgba(255,255,255,0.3)' }} />

                    {/* Status + date */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <span style={{
                        ...STATUS_STYLE[item.status],
                        fontFamily: 'var(--font-n27), sans-serif',
                        fontSize: '0.6rem', fontWeight: 700,
                        letterSpacing: '0.1em', padding: '2px 8px',
                        borderRadius: 2,
                      }}>
                        {STATUS_LABEL[item.status]}
                      </span>
                      <span style={{
                        fontFamily: 'monospace', fontSize: '0.65rem',
                        color: 'rgba(255,255,255,0.4)',
                      }}>{item.date}</span>
                    </div>

                    {/* Title */}
                    <p style={{
                      fontFamily: 'var(--font-druk), Impact, sans-serif',
                      fontSize: '0.85rem', fontWeight: 700,
                      letterSpacing: '-0.01em', color: '#fff',
                      margin: '0 0 8px',
                    }}>{item.title}</p>

                    {/* Body */}
                    <p style={{
                      fontFamily: 'var(--font-n27), sans-serif',
                      fontSize: '0.72rem', lineHeight: 1.6,
                      color: 'rgba(255,255,255,0.7)', margin: 0,
                    }}>{item.content}</p>

                    {/* Energy bar */}
                    <div style={{ marginTop: 16, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-n27), sans-serif', fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)' }}>
                          <Zap size={10} /> Energy
                        </span>
                        <span style={{ fontFamily: 'monospace', fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)' }}>{item.energy}%</span>
                      </div>
                      <div style={{ height: 2, background: 'rgba(255,255,255,0.08)', borderRadius: 1, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${item.energy}%`, background: '#E50914', borderRadius: 1 }} />
                      </div>
                    </div>

                    {/* Related nodes */}
                    {item.relatedIds.length > 0 && (
                      <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 8 }}>
                          <Link size={10} color="rgba(255,255,255,0.4)" />
                          <span style={{ fontFamily: 'var(--font-n27), sans-serif', fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>
                            Connected
                          </span>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                          {item.relatedIds.map(relId => {
                            const rel = timelineData.find(i => i.id === relId)
                            return (
                              <button
                                key={relId}
                                onClick={e => { e.stopPropagation(); toggleItem(relId) }}
                                style={{
                                  display: 'flex', alignItems: 'center', gap: 4,
                                  padding: '3px 8px',
                                  background: 'transparent',
                                  border: '1px solid rgba(255,255,255,0.15)',
                                  color: 'rgba(255,255,255,0.7)',
                                  fontFamily: 'var(--font-n27), sans-serif',
                                  fontSize: '0.65rem', letterSpacing: '0.05em',
                                  cursor: 'pointer',
                                  transition: 'border-color 0.2s, color 0.2s',
                                }}
                                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = '#E50914'; (e.currentTarget as HTMLButtonElement).style.color = '#fff' }}
                                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.15)'; (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.7)' }}
                              >
                                {rel?.title} <ArrowRight size={8} />
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
        </div>{/* end right column */}
      </div>{/* end grid */}
    </section>
  )
}
