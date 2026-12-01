import React, { useCallback, useEffect, useId, useRef, useState } from 'react'
import {
  animate,
  domAnimation,
  LazyMotion,
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform
} from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

interface HeroSectionProps {
  onBookExamClick?: () => void
}

const EASE = [0.16, 1, 0.3, 1] as const
const SWEEP_EASE = [0.76, 0, 0.24, 1] as const
const FLOOD = { fromRadius: 70, toRadius: 760 }

const HeroInkSplash: React.FC<{ onOpen: () => void }> = ({ onOpen }) => {
  const [tracing, setTracing] = useState(false)
  const [done, setDone] = useState(false)
  const openedRef = useRef(false)
  const clipId = useId()
  const wipeId = useId()

  const hole = useMotionValue(0)
  const holeEdge = useTransform(hole, (v) => v - 1)
  const maskImage = useMotionTemplate`radial-gradient(circle ${hole}px at 50% 50%, transparent ${holeEdge}px, #000 ${hole}px)`

  const open = useCallback(() => {
    if (openedRef.current) return
    openedRef.current = true
    onOpen()

    const radius = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 24
    animate(hole, radius, { duration: 0.85, ease: SWEEP_EASE }).then(() => setDone(true))
  }, [hole, onOpen])

  useEffect(() => {
    let active = true
    const timeout = new Promise((resolve) => window.setTimeout(resolve, 1200))
    Promise.race([document.fonts.ready, timeout]).then(() => {
      if (active) setTracing(true)
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!tracing) return
    const timer = window.setTimeout(open, 1400)
    return () => window.clearTimeout(timer)
  }, [tracing, open])

  useEffect(() => {
    if (done) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    window.addEventListener('keydown', open)
    return () => {
      root.style.overflow = previous
      window.removeEventListener('keydown', open)
    }
  }, [done, open])

  if (done) return null

  return (
    <m.div
      aria-hidden
      className="fixed inset-0 z-50 flex h-svh w-full flex-col bg-[#171412]"
      style={{ maskImage, WebkitMaskImage: maskImage }}
      onPointerDown={open}
    >
      <svg width="0" height="0" className="absolute" aria-hidden>
        <filter id="optica-splash-outline">
          <feMorphology in="SourceAlpha" operator="erode" radius="2" result="inside" />
          <feComposite in="SourceGraphic" in2="inside" operator="out" />
        </filter>
      </svg>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 23 1000 414" className="h-auto max-h-[70%] w-[min(88vw,130svh)] overflow-visible font-['Inter',sans-serif] font-black">
          <defs>
            <clipPath id={wipeId}>
              <m.rect
                x={0}
                y={0}
                width={1000}
                height={440}
                style={{ originX: 0 }}
                initial={{ scaleX: 0 }}
                animate={tracing ? { scaleX: 1 } : undefined}
                transition={{ delay: 0.1, duration: 0.75, ease: EASE }}
              />
            </clipPath>
            <clipPath id={clipId}>
              <m.circle
                cx={0}
                cy={230}
                r={FLOOD.fromRadius}
                initial={{ x: -260, scale: 1 }}
                animate={tracing ? { x: 500, scale: FLOOD.toRadius / FLOOD.fromRadius } : undefined}
                transition={{ delay: 0.7, duration: 0.65, ease: SWEEP_EASE }}
              />
            </clipPath>
          </defs>

          <g clipPath={`url(#${wipeId})`} filter="url(#optica-splash-outline)" textAnchor="middle">
            <text x={500} y={295} fontSize={230} letterSpacing="0.02em">
              <tspan fill="#ff4829">OPTI</tspan>
              <tspan fill="#f6f4f0">CA</tspan>
            </text>
          </g>

          <g clipPath={`url(#${clipId})`} textAnchor="middle">
            <text x={500} y={295} fontSize={230} letterSpacing="0.02em">
              <tspan fill="#ff4829">OPTI</tspan>
              <tspan fill="#f6f4f0">CA</tspan>
            </text>
          </g>
        </svg>
      </div>
    </m.div>
  )
}

export const OpticaHero: React.FC<HeroSectionProps> = ({ onBookExamClick }) => {
  const prefersReduced = useReducedMotion()
  const [opened, setOpened] = useState(false)
  const started = opened || Boolean(prefersReduced)

  // Subtle smooth parallax on mouse move
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 45, damping: 20, mass: 0.9 })
  const smoothY = useSpring(pointerY, { stiffness: 45, damping: 20, mass: 0.9 })
  const imgX = useTransform(smoothX, (v) => v * -12)
  const imgY = useTransform(smoothY, (v) => v * -8)

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced) return
    pointerX.set((e.clientX / window.innerWidth) * 2 - 1)
    pointerY.set((e.clientY / window.innerHeight) * 2 - 1)
  }

  const handlePointerLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <LazyMotion features={domAnimation}>
      <section
        id="top"
        aria-label="OPTICA Hero"
        className="relative h-svh min-h-[600px] w-full overflow-hidden bg-[#171412]"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {!prefersReduced && <HeroInkSplash onOpen={() => setOpened(true)} />}

        {/* Full-bleed background macro image */}
        <m.div
          className="absolute -inset-4"
          style={{ x: imgX, y: imgY }}
          initial={prefersReduced ? false : { scale: 1.06, opacity: 0.85 }}
          animate={started ? { scale: 1.02, opacity: 1 } : undefined}
          transition={{ duration: 1.4, ease: EASE }}
        >
          <img
            src="/images/hero-bg.jpg"
            alt="OPTICA Precision Eyewear Close-Up"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </m.div>

        {/* Subtle gradient scrim for clean header legibility */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/30"
        />

        {/* Clean 3-column Header */}
        <header className="relative z-20 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <nav aria-label="Main" className="grid h-[84px] grid-cols-[1fr_auto_1fr] items-center">
            {/* Left: Brand Name */}
            <a
              href="#top"
              className="justify-self-start overflow-y-clip font-['Inter',sans-serif] text-[26px] font-black leading-none tracking-[-0.045em] text-[#ff4829] uppercase sm:text-[30px]"
            >
              <m.span
                className="block"
                initial={prefersReduced ? false : { y: '105%' }}
                animate={started ? { y: '0%' } : undefined}
                transition={{ delay: 0.05, duration: 0.9, ease: EASE }}
              >
                OPTICA
              </m.span>
            </a>

            {/* Center: HOME */}
            <m.ul
              className="justify-self-center"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={started ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 0.2, duration: 0.8, ease: EASE }}
            >
              <li>
                <a
                  href="#top"
                  aria-current="page"
                  className="inline-flex min-h-10 items-center gap-2 text-[13px] font-medium tracking-[0.08em] text-[#f6f4f0] uppercase transition-colors hover:text-[#ff4829]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff4829]" />
                  <span>HOME</span>
                </a>
              </li>
            </m.ul>

            {/* Right: CTA Button */}
            <m.div
              className="justify-self-end"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={started ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
            >
              <button
                type="button"
                onClick={onBookExamClick}
                className="group relative inline-flex h-11 items-center gap-3.5 rounded-full border border-[#f6f4f0]/40 bg-black/25 pr-1.5 pl-5 text-[12.5px] font-semibold tracking-[0.08em] text-[#f6f4f0] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#f6f4f0] hover:bg-[#f6f4f0] hover:text-[#171412]"
              >
                <span className="hidden sm:inline">Book Exam</span>
                <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-[#ff4829] text-[#f6f4f0] transition-transform duration-300 group-hover:scale-105">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
                </span>
              </button>
            </m.div>
          </nav>
        </header>
      </section>
    </LazyMotion>
  )
}

export default OpticaHero
