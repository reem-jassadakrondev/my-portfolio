import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

// Counts the leading number of a stat ("12+" → 0…12 then "+"). Non-numeric values render as-is.
export function CountUp({ value, duration = 1.2, delay = 0 }) {
  const match = /^(\d+)(.*)$/.exec(value)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!match || !inView) return
    const controls = animate(0, Number(match[1]), {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!match || value.includes('/')) return <span>{value}</span>
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {match[2]}
    </span>
  )
}
