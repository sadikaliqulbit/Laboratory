'use client'

import { useRef, ReactNode, useEffect, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ─── Direction helpers ─── */
const dirOffset = (dir?: string) => {
  switch (dir) {
    case 'up':    return { x: 0,  y: 40 }
    case 'down':  return { x: 0,  y: -40 }
    case 'left':  return { x: 40, y: 0 }
    case 'right': return { x: -40, y: 0 }
    default:      return { x: 0,  y: 40 }
  }
}

/* ─── 1. Scroll-triggered fade (replaces motion.div + whileInView) ─── */
interface GsapDivProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  duration?: number
  rotate?: number
  scale?: number
  once?: boolean
}

export function GsapDiv({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  duration = 0.8,
  rotate = 0,
  scale = 1,
  once = true,
}: GsapDivProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!ref.current) return
    const off = dirOffset(direction)

    gsap.from(ref.current, {
      opacity: 0,
      y: off.y,
      x: off.x,
      rotate,
      scale,
      duration,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 88%',
        toggleActions: once ? 'play none none none' : 'play reverse play reverse',
      },
    })
  }, { scope: ref })

  return <div ref={ref} className={className}>{children}</div>
}

/* ─── 2. Section wrapper ─── */
interface GsapSectionProps extends GsapDivProps {}

export function GsapSection({ children, className = '', ...props }: GsapSectionProps) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!ref.current) return
    const off = dirOffset(props.direction)

    gsap.from(ref.current, {
      opacity: 0,
      y: off.y,
      x: off.x,
      rotate: props.rotate ?? 0,
      scale: props.scale ?? 1,
      duration: props.duration ?? 0.8,
      delay: props.delay ?? 0,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 88%',
        toggleActions: props.once !== false ? 'play none none none' : 'play reverse play reverse',
      },
    })
  }, { scope: ref })

  return <section ref={ref} className={className}>{children}</section>
}

/* ─── 3. Hero entrance (auto-play on mount, no scroll trigger) ─── */
interface GsapHeroProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  duration?: number
  rotate?: number
  scale?: number
}

export function GsapHero({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  duration = 0.9,
  rotate = 0,
  scale = 1,
}: GsapHeroProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!ref.current) return
    const off = dirOffset(direction)

    gsap.from(ref.current, {
      opacity: 0,
      y: off.y,
      x: off.x,
      rotate,
      scale,
      duration,
      delay,
      ease: 'back.out(1.4)',
    })
  }, { scope: ref })

  return <div ref={ref} className={className}>{children}</div>
}

/* ─── 4. Continuous pulse / float (replaces motion animate repeat) ─── */
interface GsapPulseProps {
  children: ReactNode
  className?: string
  duration?: number
  y?: number
  scale?: number
  delay?: number
}

export function GsapPulse({
  children,
  className = '',
  duration = 3,
  y = 10,
  scale = 1.05,
  delay = 0,
}: GsapPulseProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!ref.current) return
    gsap.to(ref.current, {
      y,
      scale,
      duration,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay,
    })
  }, { scope: ref })

  return <div ref={ref} className={className}>{children}</div>
}

/* ─── 5. Stagger container (animates direct children) ─── */
interface GsapStaggerProps {
  children: ReactNode
  className?: string
  stagger?: number
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  duration?: number
  childSelector?: string
}

export function GsapStagger({
  children,
  className = '',
  stagger = 0.12,
  delay = 0,
  direction = 'up',
  duration = 0.7,
  childSelector = ':scope > *',
}: GsapStaggerProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!ref.current) return
    const off = dirOffset(direction)
    const kids = ref.current.querySelectorAll(childSelector)
    if (!kids.length) return

    gsap.from(kids, {
      opacity: 0,
      y: off.y,
      x: off.x,
      rotate: 3,
      duration,
      delay,
      stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    })
  }, { scope: ref })

  return <div ref={ref} className={className}>{children}</div>
}

/* ─── 6. Hover lift wrapper ─── */
interface GsapHoverProps {
  children: ReactNode
  className?: string
  lift?: number
  scale?: number
}

export function GsapHover({
  children,
  className = '',
  lift = -8,
  scale = 1.02,
}: GsapHoverProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const onEnter = () => gsap.to(el, { y: lift, scale, duration: 0.35, ease: 'power2.out' })
    const onLeave = () => gsap.to(el, { y: 0, scale: 1, duration: 0.35, ease: 'power2.out' })

    el.addEventListener('mouseenter', onEnter)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mouseenter', onEnter)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [lift, scale])

  return <div ref={ref} className={className}>{children}</div>
}

/* ─── 7. Navbar slide-down ─── */
export function GsapNav({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!ref.current) return
    gsap.from(ref.current, {
      y: -100,
      opacity: 0,
      duration: 0.8,
      ease: 'bounce.out',
    })
  }, { scope: ref })

  return <nav ref={ref} className={className}>{children}</nav>
}

/* ─── 8. Mobile menu dropdown ─── */
export function GsapMenu({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useGSAP(() => {
    if (!ref.current || !ready) return
    gsap.from(ref.current, {
      opacity: 0,
      y: -16,
      duration: 0.35,
      ease: 'power2.out',
    })
  }, { scope: ref, dependencies: [ready] })

  useEffect(() => {
    setReady(true)
    return () => setReady(false)
  }, [])

  return <div ref={ref} className={className}>{children}</div>
}

/* ─── 9. Count-up number animation ─── */
interface GsapCountProps {
  value: string
  className?: string
}

export function GsapCount({ value, className = '' }: GsapCountProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const num = parseFloat(value.replace(/[^0-9.]/g, ''))
  const suffix = value.replace(/[0-9.]/g, '')
  const isInt = Number.isInteger(num)

  useGSAP(() => {
    if (!ref.current || Number.isNaN(num)) return
    const obj = { val: 0 }
    gsap.to(obj, {
      val: num,
      duration: 1.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      onUpdate: () => {
        if (ref.current) {
          ref.current.textContent = (isInt ? Math.round(obj.val) : obj.val.toFixed(1)) + suffix
        }
      },
    })
  }, { scope: ref })

  return <span ref={ref} className={className}>{value}</span>
}
