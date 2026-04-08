"use client";

import { Card } from '@/components/ui/card'

interface DaySchedule {
  day: string
  classes: string[]
}

interface WeeklyScheduleGridProps {
  days?: DaySchedule[]
  bookingRule?: string
}

export default function WeeklyScheduleGrid({
  days = [
    { day: 'Mon', classes: ['6:30 Sunrise Flow', '6:00 PM Power Vinyasa'] },
    { day: 'Tue', classes: ['7:00 AM Pilates Burn', '7:15 PM Candlelight Yin'] },
    { day: 'Wed', classes: ['6:30 AM Mobility Flow', '5:30 PM Core Pilates'] },
    { day: 'Thu', classes: ['9:00 AM Gentle Yoga', '6:30 PM Sculpt + Stretch'] },
    { day: 'Fri', classes: ['7:00 AM Energize Flow', '5:30 PM Weekend Warmup'] },
    { day: 'Sat', classes: ['9:30 AM Full Body Pilates', '11:00 AM Breath + Restore'] },
    { day: 'Sun', classes: ['10:00 AM Community Flow', '5:00 PM Deep Reset Yin'] },
  ],
  bookingRule = 'Booking opens 7 days ahead. Late cancellations within 6 hours incur a class credit charge.',
}: Partial<WeeklyScheduleGridProps>) {
  return (
    <section className="space-y-4">
      <div className="grid gap-4 md:grid-cols-7">
        {days.map((d) => (
          <Card key={d.day} className="rounded-xl border p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#FF2E00]">{d.day}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {d.classes.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </Card>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">{bookingRule}</p>
    </section>
  )
}
