'use client'

import Image from 'next/image'
import { Award, Sparkles } from 'lucide-react'
import { Card } from '@/components/ui/card'

interface TrainerCardProps {
  name?: string
  role?: string
  photoSrc?: string
  specialties?: string[]
  certifications?: string[]
  signatureClass?: string
}

export default function TrainerCard({
  name = 'Maya Chen',
  role = 'Senior Yoga Instructor',
  photoSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577370/site-images/team-people/10375912.jpg',
  specialties = ['Vinyasa', 'Mobility', 'Breathwork'],
  certifications = ['RYT-500', 'Pilates Mat Level 2'],
  signatureClass = 'Sunrise Strength Flow',
}: Partial<TrainerCardProps>) {
  return (
    <Card className="group overflow-hidden rounded-xl border transition-all duration-300 hover:-translate-y-1">
      <div className="relative">
        <Image src={photoSrc} alt={name} width={700} height={700} className="h-64 w-full object-cover" unoptimized />
      </div>
      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-xl font-semibold">{name}</h3>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {specialties.map((s) => (
            <span key={s} className="rounded-full border px-3 py-1 text-xs">{s}</span>
          ))}
        </div>
        <ul className="space-y-1 text-sm">
          {certifications.map((c) => (
            <li key={c} className="flex items-center gap-2"><Award size={14} className="text-[#FF2E00]" />{c}</li>
          ))}
        </ul>
        <p className="flex items-center gap-2 text-sm font-medium text-[#111111]"><Sparkles size={14} className="text-[#FF2E00]" /> Signature: {signatureClass}</p>
      </div>
    </Card>
  )
}
