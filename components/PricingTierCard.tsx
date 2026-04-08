"use client";

import { Check } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface PricingTierCardProps {
  name?: string
  price?: string
  cadence?: string
  features?: string[]
  recommended?: boolean
  ctaLabel?: string
}

export default function PricingTierCard({
  name = 'Flow Unlimited',
  price = '$149',
  cadence = '/month',
  features = ['Unlimited classes', 'Priority booking', '2 guest passes', 'Locker + mat storage'],
  recommended = true,
  ctaLabel = 'Choose Plan',
}: Partial<PricingTierCardProps>) {
  return (
    <Card className={cn('rounded-xl border p-6', recommended && 'border-[#FF2E00] shadow-md')}>
      {recommended && <p className="mb-4 inline-block rounded-full bg-[#FF2E00] px-3 py-1 text-xs font-semibold uppercase text-white">Recommended</p>}
      <h3 className="text-xl font-semibold">{name}</h3>
      <p className="mt-2 text-4xl font-bold">{price}<span className="text-sm font-medium text-muted-foreground">{cadence}</span></p>
      <ul className="mt-5 space-y-2">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm"><Check size={14} className="text-[#FF2E00]" />{f}</li>
        ))}
      </ul>
      <Button className={cn('mt-6 w-full', recommended ? 'bg-[#FF2E00] text-white hover:bg-[#ff4f29]' : '')}>{ctaLabel}</Button>
    </Card>
  )
}
