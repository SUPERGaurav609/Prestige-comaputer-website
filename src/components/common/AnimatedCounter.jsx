'use client'

import { useEffect, useRef, useState } from 'react'

export default function AnimatedCounter({ value = 0, duration = 220, className = '' }) {
  const target = Number.isFinite(Number(value)) ? Number(value) : 0
  const [displayValue, setDisplayValue] = useState(target)
  const [bumping, setBumping] = useState(false)
  const currentRef = useRef(target)
  const rafRef = useRef(null)

  useEffect(() => {
    const startVal = currentRef.current
    if (startVal === target) return undefined

    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion || typeof window === 'undefined') {
      currentRef.current = target
      setDisplayValue(target)
      return undefined
    }

    setBumping(true)
    const startTime = window.performance.now()

    const tick = (now) => {
      const elapsed = now - startTime
      const t = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      const next = Math.round(startVal + (target - startVal) * eased)
      currentRef.current = next
      setDisplayValue(next)

      if (t < 1) {
        rafRef.current = window.requestAnimationFrame(tick)
      } else {
        currentRef.current = target
        setDisplayValue(target)
        setBumping(false)
        rafRef.current = null
      }
    }

    rafRef.current = window.requestAnimationFrame(tick)

    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }
  }, [target, duration])

  return (
    <span
      className={`inline-block tabular-nums transition-transform duration-150 ${
        bumping ? 'scale-110' : 'scale-100'
      } ${className}`}
    >
      {displayValue}
    </span>
  )
}
