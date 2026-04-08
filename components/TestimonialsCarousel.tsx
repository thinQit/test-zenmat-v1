'use client'

import { useEffect, useState, TouchEvent } from 'react'
import { Star } from 'lucide-react'
import { Card } from '@/components/ui/card'

interface Testimonial {
  name: string
  quote: string
  classType: string
  rating: number
}

interface TestimonialsCarouselProps {
  testimonials?: Testimonial[]
}

export default function TestimonialsCarousel({
  testimonials = [
    { name: 'Sofia R.', quote: 'ZenMat helped me rebuild strength after burnout. Every class feels intentional.', classType: 'Vinyasa', rating: 5 },
    { name: 'Lena K.', quote: 'The instructors are warm, precise, and deeply supportive. I feel grounded every week.', classType: 'Pilates', rating: 5 },
    { name: 'Marcus T.', quote: 'Beautiful space, thoughtful programming, and a real sense of community.', classType: 'Yin + Restore', rating: 5 },
  ],
}: Partial<TestimonialsCarouselProps>) {
  const [index, setIndex] = useState(0)
  const [startX, setStartX] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((v) => (v + 1) % testimonials.length), 4500)
    return () => clearInterval(id)
  }, [testimonials.length])

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => setStartX(e.touches[0].clientX)
  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const dx = e.changedTouches[0].clientX - startX
    if (dx > 50) setIndex((v) => (v - 1 + testimonials.length) % testimonials.length)
    if (dx < -50) setIndex((v) => (v + 1) % testimonials.length)
  }

  const t = testimonials[index]
  return (
    <Card onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} className="rounded-xl border p-8">
      <div className="flex gap-1 text-[#FF2E00]">{Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
      <p className="mt-4 text-lg">“{t.quote}”</p>
      <p className="mt-4 text-sm font-semibold">{t.name}</p>
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{t.classType}</p>
    </Card>
  )
}
