'use client'

import { useEffect, useRef, useState } from 'react'

interface Stat {
  label: string
  value: number
  suffix?: string
}

interface StatsCounterProps {
  stats?: Stat[]
  amenities?: string[]
}

export default function StatsCounter({
  stats = [
    { label: 'Active Members', value: 1200, suffix: '+' },
    { label: 'Classes Monthly', value: 180, suffix: '+' },
    { label: 'Avg. Rating', value: 49, suffix: '/50' },
  ],
  amenities = ['Eco-friendly mats', 'Aromatherapy studio', 'Heated room option', 'Complimentary tea bar'],
}: Partial<StatsCounterProps>) {
  const [started, setStarted] = useState(false)
  const [counts, setCounts] = useState(stats.map(() => 0))
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setStarted(true), { threshold: 0.35 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    const duration = 1200
    const step = 24
    let elapsed = 0
    const id = setInterval(() => {
      elapsed += step
      const progress = Math.min(elapsed / duration, 1)
      setCounts(stats.map((s) => Math.floor(s.value * progress)))
      if (progress === 1) clearInterval(id)
    }, step)
    return () => clearInterval(id)
  }, [started, stats])

  return (
    <section ref={ref} className="grid gap-8 md:grid-cols-2">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s, i) => (
          <div key={s.label} className="rounded-xl border bg-card p-5">
            <p className="text-3xl font-bold text-[#111111]">{counts[i]}{s.suffix}</p>
            <p className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
      <ul className="grid gap-2 text-sm">
        {amenities.map((a) => <li key={a}>• {a}</li>)}
      </ul>
    </section>
  )
}
