import React, { useEffect, useRef, useState } from 'react'

export default function AnimatedStat({ value, suffix = '', duration = 1400 }) {
  const [display, setDisplay] = useState(0)
  const rafRef = useRef()
  const prevRef = useRef(0)

  useEffect(() => {
    const to = Number(value) || 0
    const from = prevRef.current
    prevRef.current = to
    const start = performance.now()

    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3) }

    function tick(now) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      setDisplay(Math.round(from + (to - from) * easeOutCubic(progress)))
      if (progress < 1) rafRef.current = requestAnimationFrame(tick)
    }

    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [value, duration])

  return <>{display}{suffix}</>
}
