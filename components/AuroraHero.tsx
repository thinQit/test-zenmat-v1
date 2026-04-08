'use client'

import Link from 'next/link'
import Image from 'next/image'
import { AuroraBackground } from '@/components/ui/backgrounds/aurora-background'
import { Button } from '@/components/ui/button'

interface AuroraHeroProps {
  title?: string
  subtitle?: string
  imageSrc?: string
}

export default function AuroraHero({
  title = 'Find Balance. Build Strength. Breathe Deeply.',
  subtitle = 'Boutique yoga and pilates classes designed for mindful movement and lasting energy.',
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771578084/site-images/fitness/13106579.jpg',
}: Partial<AuroraHeroProps>) {
  return (
    <AuroraBackground className="min-h-screen bg-[#111111]">
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-28 md:grid-cols-2 md:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-[#FF2E00]">ZenMat Yoga</p>
          <h1 className="mt-4 text-4xl font-bold uppercase leading-tight text-white md:text-6xl">{title}</h1>
          <p className="mt-4 max-w-xl text-white/80">{subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild className="bg-[#FF2E00] text-white hover:bg-[#ff4f29]">
              <Link href="#contact">Book Free Trial</Link>
            </Button>
            <Button asChild variant="outline" className="border-white/30 text-white hover:bg-white/10">
              <Link href="#classes">View Schedule</Link>
            </Button>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4 text-white">
            <div><p className="text-2xl font-semibold">30+</p><p className="text-xs uppercase text-white/70">Weekly Classes</p></div>
            <div><p className="text-2xl font-semibold">12</p><p className="text-xs uppercase text-white/70">Expert Coaches</p></div>
            <div><p className="text-2xl font-semibold">4.9★</p><p className="text-xs uppercase text-white/70">Member Rating</p></div>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-xl border border-white/15">
          <Image src={imageSrc} alt="ZenMat Yoga class" width={900} height={900} className="h-[500px] w-full object-cover" unoptimized />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/45 to-transparent" />
        </div>
      </section>
    </AuroraBackground>
  )
}
