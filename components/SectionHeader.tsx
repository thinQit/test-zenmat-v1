"use client";

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface Cta {
  label: string
  href: string
  variant?: 'default' | 'outline'
}

interface SectionHeaderProps {
  eyebrow?: string
  title?: string
  subtitle?: string
  ctas?: Cta[]
  align?: 'left' | 'center'
}

export default function SectionHeader({
  eyebrow = 'ZenMat Yoga',
  title = 'Move with intention',
  subtitle = 'Mindful classes for strength, mobility, and calm.',
  ctas = [],
  align = 'left',
}: Partial<SectionHeaderProps>) {
  return (
    <div className={cn('space-y-4', align === 'center' ? 'text-center' : 'text-left')}>
      <p className="text-xs uppercase tracking-[0.2em] text-[#FF2E00]">{eyebrow}</p>
      <h2 className="text-3xl font-bold uppercase text-[#111111] md:text-5xl">{title}</h2>
      <p className="max-w-2xl text-sm text-muted-foreground md:text-base">{subtitle}</p>
      {ctas.length > 0 && (
        <div className={cn('flex flex-wrap gap-3', align === 'center' && 'justify-center')}>
          {ctas.map((cta) => (
            <Button key={cta.href} asChild variant={cta.variant === 'outline' ? 'outline' : 'default'} className={cn(cta.variant !== 'outline' && 'bg-[#FF2E00] text-white hover:bg-[#ff4f29]')}>
              <a href={cta.href}>{cta.label}</a>
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}
