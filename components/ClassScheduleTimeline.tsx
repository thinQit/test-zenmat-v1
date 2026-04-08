'use client'

import { Clock3, User2, Signal, Users } from 'lucide-react'
import RevealOnScroll from '@/components/RevealOnScroll'
import { Card } from '@/components/ui/card'

interface ScheduleItem {
  time: string
  duration: string
  className: string
  level: string
  coach: string
  spotsLeft: number
}

interface ClassScheduleTimelineProps {
  items?: ScheduleItem[]
}

export default function ClassScheduleTimeline({
  items = [
    { time: '06:30 AM', duration: '45 min', className: 'Sunrise Flow', level: 'All Levels', coach: 'Maya Chen', spotsLeft: 5 },
    { time: '09:00 AM', duration: '50 min', className: 'Core Pilates', level: 'Intermediate', coach: 'Nina Brooks', spotsLeft: 3 },
    { time: '12:15 PM', duration: '45 min', className: 'Lunch Reset Yin', level: 'Beginner', coach: 'Aria Wells', spotsLeft: 8 },
    { time: '06:00 PM', duration: '60 min', className: 'Power Vinyasa', level: 'Advanced', coach: 'Leo Hart', spotsLeft: 2 },
  ],
}: Partial<ClassScheduleTimelineProps>) {
  return (
    <div className="space-y-5">
      {items.map((item, i) => (
        <RevealOnScroll key={item.time + item.className} delay={i * 0.08}>
          <Card className="rounded-xl border p-5">
            <div className="grid gap-4 md:grid-cols-6 md:items-center">
              <div className="font-semibold text-[#111111]">{item.time}</div>
              <div className="flex items-center gap-2 text-sm"><Clock3 size={16} /> {item.duration}</div>
              <div className="font-medium">{item.className}</div>
              <div className="flex items-center gap-2 text-sm"><Signal size={16} /> {item.level}</div>
              <div className="flex items-center gap-2 text-sm"><User2 size={16} /> {item.coach}</div>
              <div className="flex items-center gap-2 text-sm text-[#FF2E00]"><Users size={16} /> {item.spotsLeft} spots left</div>
            </div>
          </Card>
        </RevealOnScroll>
      ))}
    </div>
  )
}
