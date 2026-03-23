import { useEffect, useRef, useState } from 'react'

function easeOut(t) { return 1 - Math.pow(1 - t, 3) }

export default function useCountUp(target, { duration = 2000, active = false, isFloat = false } = {}) {
  const [count, setCount] = useState(0)
  const startRef = useRef(null)
  const frameRef = useRef(null)

  useEffect(() => {
    if (!active) return
    startRef.current = null
    const step = (ts) => {
      if (!startRef.current) startRef.current = ts
      const progress = Math.min((ts - startRef.current) / duration, 1)
      const value = easeOut(progress) * target
      setCount(isFloat ? parseFloat(value.toFixed(2)) : Math.floor(value))
      if (progress < 1) frameRef.current = requestAnimationFrame(step)
      else setCount(target)
    }
    frameRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frameRef.current)
  }, [active, target, duration])

  return count
}
