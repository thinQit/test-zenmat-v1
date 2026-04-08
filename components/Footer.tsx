"use client";

import Link from 'next/link'
import { Instagram, Facebook, Youtube } from 'lucide-react'

interface FooterProps {
  studioName?: string
  address?: string
  email?: string
  phone?: string
}

export default function Footer({
  studioName = 'ZenMat Yoga',
  address = '145 Willow Lane, Brooklyn, NY 11201',
  email = 'hello@zenmatyoga.com',
  phone = '(212) 555-0198',
}: Partial<FooterProps>) {
  return (
    <footer className="bg-[#111111] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-4 md:px-8">
        <div>
          <h3 className="font-semibold uppercase tracking-[0.14em]">{studioName}</h3>
          <p className="mt-4 text-sm text-white/80">{address}</p>
          <p className="mt-2 text-sm text-white/80">{email}</p>
          <p className="mt-2 text-sm text-white/80">{phone}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li><Link href="#classes">Class Schedule</Link></li>
            <li><Link href="#trainers">Instructors</Link></li>
            <li><Link href="#pricing">Memberships</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Policies</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li><Link href="#">Terms of Service</Link></li>
            <li><Link href="#">Privacy Policy</Link></li>
            <li><Link href="#">Cancellation Policy</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Community</h4>
          <div className="mt-4 flex gap-3">
            <Link href="#" className="rounded-md border border-white/20 p-2 hover:bg-white/10"><Instagram size={16} /></Link>
            <Link href="#" className="rounded-md border border-white/20 p-2 hover:bg-white/10"><Facebook size={16} /></Link>
            <Link href="#" className="rounded-md border border-white/20 p-2 hover:bg-white/10"><Youtube size={16} /></Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
