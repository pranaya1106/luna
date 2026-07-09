'use client'

import { useRef, useState, useEffect } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

const PHOTO = '/photo.jpg'
const HOLO_TOP_LEFT =
  'https://framerusercontent.com/images/OLDYsHB9RMavvQrkVRNy08ZXYE.png'
const HOLO_BOTTOM_RIGHT =
  'https://framerusercontent.com/images/lIIjRX5gxRdY7UWw5wqIXicPOA.png'
const TEXTURE =
  'https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png'

const COLOR_BG       = '#000000'
const COLOR_TEXT     = 'rgba(255,255,255,0.55)'
const COLOR_TEXT_DIM = 'rgba(255,255,255,0.35)'
const COLOR_HEADING  = 'rgba(222,222,222,0.72)'
const COLOR_BODY     = 'rgba(222,222,222,0.55)'

const TICKER_L = 'WEB DEVELOPER · '.repeat(8)
const TICKER_R = 'UI UX DESIGNER · '.repeat(8)

const BAND_FONT = {
  fontFamily:    'var(--font-druk), Impact, "Arial Black", sans-serif',
  fontSize:      'clamp(1.5rem, 7.5vw, 10rem)',
  fontWeight:    900 as const,
  letterSpacing: '-0.03em',
  lineHeight:    0.85,
  color:         COLOR_HEADING,
  userSelect:    'none'      as const,
  textTransform: 'uppercase' as const,
}

const easeOut = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const reduce     = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef  = useRef<HTMLDivElement>(null)

  // Pixel delta to move the card from between-tickers to viewport centre.
  const [cardYDelta, setCardYDelta] = useState(0)
  useEffect(() => {
    const compute = () => {
      const vh = window.innerHeight
      const vw = window.innerWidth
      setCardYDelta(0.50 * vh - (0.32 * vh + 0.0912 * vw))
    }
    compute()
    window.addEventListener('resize', compute)
    return () => window.removeEventListener('resize', compute)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  // ── Two separate progress tracks ─────────────────────────────────
  // Flip uses RAW scroll — no spring — so it never oscillates at 90°.
  // Position + scale get a gentle spring for cinematic lag.
  const posProgress = useSpring(scrollYProgress, {
    stiffness: 55,
    damping:   28,
    mass:      0.7,
  })

  // ── Tickers ───────────────────────────────────────────────────────
  const tickerOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0])

  // ── Card position + size (sprung) ─────────────────────────────────
  const cardY     = useTransform(posProgress, [0, 0.50], [0,    cardYDelta])
  const cardScale = useTransform(posProgress, [0, 0.50], [1,    1.65])

  // ── Card flip — raw scroll, no spring, no oscillation at 90° ─────
  const sceneRotateY = useTransform(scrollYProgress, [0.06, 0.42], [0, 180])

  // ── About content ─────────────────────────────────────────────────
  const aboutOpacity = useTransform(posProgress, [0.50, 0.66], [0, 1])
  const aboutLeftX   = useTransform(posProgress, [0.50, 0.66], [-56, 0])
  const aboutRightX  = useTransform(posProgress, [0.50, 0.66], [ 56, 0])

  // Reduced-motion: jump straight to end states
  const sry = reduce ? 180       : sceneRotateY
  const cy  = reduce ? cardYDelta: cardY
  const cs  = reduce ? 1.65      : cardScale
  const to  = reduce ? 0         : tickerOpacity
  const ao  = reduce ? 1         : aboutOpacity
  const alx = reduce ? 0         : aboutLeftX
  const arx = reduce ? 0         : aboutRightX

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      style={{ background: COLOR_BG, height: '400vh', position: 'relative', zIndex: 1 }}
    >
      <style>{`
        @keyframes hl-tick-left  { from{transform:translateX(0)}    to{transform:translateX(-50%)} }
        @keyframes hl-tick-right { from{transform:translateX(-50%)} to{transform:translateX(0)}    }
        .hl-left  { animation: hl-tick-left  320s linear 200ms infinite; }
        .hl-right { transform:translateX(-50%); animation:hl-tick-right 320s linear 200ms infinite; }
        @media(prefers-reduced-motion:reduce){
          .hl-left,.hl-right { animation:none; transform:none; }
        }
      `}</style>

      <div ref={stickyRef} style={{ position:'sticky', top:0, height:'100vh', overflow:'hidden' }}>

        {/* Noise */}
        <div aria-hidden style={{
          position:'absolute', inset:0,
          backgroundImage:`url('${TEXTURE}')`, backgroundSize:'161px',
          backgroundRepeat:'repeat', opacity:0.04, pointerEvents:'none', zIndex:0,
        }}/>

        {/* ── TICKERS ───────────────────────────────────────────────── */}
        <motion.div style={{
          position:'absolute', top:'50%', left:0, width:'100%',
          transform:'translateY(calc(-50% - 18vh))',
          opacity: to, zIndex:1, pointerEvents:'none',
        }}>
          <motion.div drag dragConstraints={stickyRef} dragElastic={0.15} whileDrag={{ cursor:'grabbing', scale:1.05 }}
            initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
            transition={{ duration:0.8, delay:0.3, ease:easeOut }}
            style={{ position:'absolute', width:'clamp(60px,10vw,140px)', height:'clamp(60px,10vw,140px)',
                     top:'clamp(-44px,-4.5vw,-60px)', left:30, zIndex:5,
                     cursor:'grab', userSelect:'none', touchAction:'none', pointerEvents:'auto' }}>
            <img src={HOLO_TOP_LEFT} alt="" draggable={false}
                 style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}/>
          </motion.div>

          <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
            transition={{ duration:0.8, ease:easeOut }}>
            <div style={{ overflow:'hidden' }}>
              <div className="hl-left" style={{ display:'flex', width:'max-content', whiteSpace:'nowrap', ...BAND_FONT }}>
                <span>{TICKER_L}</span><span aria-hidden="true">{TICKER_L}</span>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
            transition={{ duration:0.8, delay:0.18, ease:easeOut }}>
            <div style={{ overflow:'hidden' }}>
              <div className="hl-right" style={{ display:'flex', width:'max-content', whiteSpace:'nowrap', ...BAND_FONT }}>
                <span>{TICKER_R}</span><span aria-hidden="true">{TICKER_R}</span>
              </div>
            </div>
          </motion.div>

        </motion.div>

        {/* ── HOLO BOTTOM-RIGHT (outside ticker so drag works) ─────── */}
        <motion.div drag dragConstraints={stickyRef} dragElastic={0.15} whileDrag={{ cursor:'grabbing', scale:1.05 }}
          initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.8, delay:0.5, ease:easeOut }}
          style={{
            position:'absolute',
            top:'calc(50% - 18vh + 8vw)',
            left:'calc(100% - 30px - clamp(80px,12vw,160px))',
            width:'clamp(80px,12vw,160px)', height:'clamp(80px,12vw,160px)',
            zIndex:25,
            opacity: to,
            cursor:'grab', userSelect:'none', touchAction:'none',
          }}>
          <img src={HOLO_BOTTOM_RIGHT} alt="" draggable={false}
               style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}/>
        </motion.div>

        {/* ── CARD ──────────────────────────────────────────────────────
            One single card element the whole way through.

            Layer 1 — position wrapper: centres the card horizontally,
                       starts it between the tickers via CSS top value.
            Layer 2 — scroll wrapper (motion): drives Y-shift + scale.
            Layer 3 — perspective div: sets the 3-D camera.
            Layer 4 — scene (motion): rotates 0→180° on its Y axis
                       with transformStyle:'preserve-3d'.
            Layer 5a — front face: grayscale, backfaceVisibility hidden,
                        no extra transform (faces forward at 0°).
            Layer 5b — back  face: full colour, backfaceVisibility hidden,
                        pre-rotated 180° so it starts facing backward
                        and becomes visible when the scene hits 180°.    */}
        <div style={{
          position:'absolute', left:'50%', zIndex:20,
          top:'32vh',    /* top of 2nd ticker row */
          transform:'translateX(-50%)',
        }}>
          {/* entrance fade */}
          <motion.div
            initial={{ opacity:0 }} animate={{ opacity:1 }}
            transition={{ duration:1.1, delay:0.8, ease:easeOut }}
          >
            {/* scroll-driven position + scale */}
            <motion.div style={{ y: cy, scale: cs }}>

              {/* Shadow lives OUTSIDE the preserve-3d context so it never
                  participates in compositing layers and can't cause artifacts */}
              <div style={{
                borderRadius: 20,
                boxShadow:    '0 32px 80px rgba(0,0,0,0.9)',
              }}>
                {/* perspective camera */}
                <div style={{ perspective:1400, perspectiveOrigin:'50% 50%' }}>

                  {/* scene — ONLY property: rotateY + preserve-3d.
                      Nothing else here that could create a stacking context. */}
                  <motion.div style={{
                    width:          'clamp(160px,16vw,260px)',
                    aspectRatio:    '400/456',
                    position:       'relative',
                    transformStyle: 'preserve-3d',
                    rotateY:        sry,
                    willChange:     'transform',
                  }}>

                    {/* Front face — stripped to the minimum required for 3D.
                        borderRadius clips via the <img> only — no stacking context
                        created inside preserve-3d.                              */}
                    <div style={{
                      position:          'absolute', inset:0,
                      backfaceVisibility:'hidden',
                    }}>
                      <img src={PHOTO} alt="Portrait" draggable={false} style={{
                        width:'100%', height:'100%',
                        objectFit:'cover', objectPosition:'center 15%',
                        display:'block', filter:'grayscale(1)',
                        borderRadius: 20,
                      }}/>
                    </div>

                    {/* Back face — full colour, pre-rotated 180° statically */}
                    <div style={{
                      position:          'absolute', inset:0,
                      backfaceVisibility:'hidden',
                      transform:         'rotateY(180deg)',
                    }}>
                      <img src={PHOTO} alt="" draggable={false} style={{
                        width:'100%', height:'100%',
                        objectFit:'cover', objectPosition:'center 15%',
                        display:'block', borderRadius: 20,
                      }}/>
                    </div>

                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* ── ABOUT LEFT ────────────────────────────────────────────── */}
        <motion.div style={{
          position:'absolute', left:'5%', top:'50%', translateY:'-50%',
          width:'clamp(160px,22vw,320px)',
          opacity:ao, x:alx, zIndex:10,
          display:'flex', flexDirection:'column', gap:20,
        }}>
          <span style={{
            fontFamily:'var(--font-druk), Impact, "Arial Black", sans-serif',
            fontSize:'clamp(2.5rem,7vw,7rem)', fontWeight:900,
            letterSpacing:'-0.04em', lineHeight:0.85,
            color:COLOR_HEADING, display:'block',
          }}>Hey!</span>
          <p style={{
            fontFamily:'var(--font-n27), sans-serif',
            fontSize:'clamp(0.85rem,1.2vw,1.1rem)', fontWeight:500,
            lineHeight:1.65, color:COLOR_BODY, margin:0,
          }}>
            I&apos;m a B.Tech CS student who designs and builds responsive,
            component-based web apps with React, Next.js, and thoughtful UI/UX.
          </p>
        </motion.div>

        {/* ── ABOUT RIGHT ───────────────────────────────────────────── */}
        <motion.div style={{
          position:'absolute', right:'5%', top:'50%', translateY:'-50%',
          width:'clamp(160px,22vw,320px)',
          opacity:ao, x:arx, zIndex:10,
          display:'flex', flexDirection:'column', gap:24,
        }}>
          <p style={{
            fontFamily:'var(--font-n27), sans-serif',
            fontSize:'clamp(0.85rem,1.2vw,1.1rem)', fontWeight:500,
            lineHeight:1.65, color:COLOR_BODY, margin:0,
          }}>
            From WordPress storefronts to full-stack analytics dashboards,
            I like turning ideas into interfaces people can actually use —
            prototyped in Figma, shipped with clean code.
          </p>
          <p style={{
            fontFamily:'var(--font-n27), sans-serif',
            fontSize:'clamp(0.85rem,1.2vw,1.1rem)', fontWeight:500,
            lineHeight:1.65, color:COLOR_BODY, margin:0,
          }}>
            Currently sharpening AI-assisted workflows and core CS fundamentals,
            while looking for a software development internship.
          </p>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <a href="#contact" style={{
              fontFamily:'var(--font-n27), sans-serif',
              fontSize:'clamp(0.8rem,1vw,0.95rem)', fontWeight:600,
              letterSpacing:'0.08em', textTransform:'uppercase',
              color:COLOR_TEXT_DIM, textDecoration:'none', transition:'color 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = COLOR_HEADING)}
              onMouseLeave={e => (e.currentTarget.style.color = COLOR_TEXT_DIM)}
            >Get Started</a>
            <div style={{
              width:30, height:30, borderRadius:'50%',
              border:`1px solid ${COLOR_TEXT_DIM}`,
              display:'flex', alignItems:'center', justifyContent:'center',
              color:COLOR_TEXT_DIM, fontSize:13,
            }}>↗</div>
          </div>
        </motion.div>

        {/* ── BOTTOM BAR ────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.8, delay:0.65, ease:easeOut }}
          style={{
            position:'absolute', bottom:20, left:30, right:30,
            display:'flex', alignItems:'flex-end', justifyContent:'space-between',
            zIndex:5,
          }}
        >
          <span style={{
            fontFamily:'var(--font-druk), Impact, sans-serif',
            fontSize:'clamp(1.25rem,2.8vw,3rem)', fontWeight:700,
            letterSpacing:'-0.04em', lineHeight:1,
            color:COLOR_TEXT, textTransform:'uppercase',
          }}>©2026</span>
          <span style={{
            fontFamily:'var(--font-n27), sans-serif',
            fontSize:13, fontWeight:500,
            letterSpacing:'0.12em', lineHeight:1.4,
            color:COLOR_TEXT_DIM, textTransform:'uppercase',
          }}>/CREATING SINCE 2024</span>
        </motion.div>

      </div>
    </section>
  )
}
