'use client'

import { ReactNode, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface RevealOnScrollProps {
  children?: ReactNode
  className?: string
  delay?: number
}

export default function RevealOnScroll({
  children = null,
  className = '',
  delay = 0,
}: Partial<RevealOnScrollProps>) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setShow(true)
    }, { threshold: 0.2 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: delay + 's' }}
      className={cn(
        'translate-y-6 opacity-0 transition-all duration-700',
        show && 'translate-y-0 opacity-100',
        className
      )}
    >
      {children}
    </div>
  )
}
