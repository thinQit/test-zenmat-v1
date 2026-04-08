'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  href: string
}

interface NavbarProps {
  logoText?: string
  links?: NavItem[]
  ctaLabel?: string
  ctaHref?: string
}

export default function Navbar({
  logoText = 'ZENMAT YOGA',
  links = [
    { label: 'Classes', href: '#classes' },
    { label: 'Instructors', href: '#trainers' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ],
  ctaLabel = 'Start Trial',
  ctaHref = '#contact',
}: Partial<NavbarProps>) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'bg-[#111111]/95 shadow-lg backdrop-blur-md' : 'bg-transparent'
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <Link href="/" className="font-semibold tracking-[0.15em] text-white">
          {logoText}
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-sm font-medium uppercase tracking-wide text-white/90 hover:text-[#FF2E00]">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button asChild className="bg-[#FF2E00] text-white hover:bg-[#ff4f29]">
            <Link href={ctaHref}>{ctaLabel}</Link>
          </Button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-md border border-white/20 p-2 text-white md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#111111] px-4 py-4 md:hidden">
          <ul className="space-y-3">
            {links.map((item) => (
              <li key={item.href}>
                <Link onClick={() => setOpen(false)} href={item.href} className="block text-sm uppercase tracking-wide text-white/90">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button asChild className="mt-4 w-full bg-[#FF2E00] text-white hover:bg-[#ff4f29]">
            <Link onClick={() => setOpen(false)} href={ctaHref}>
              {ctaLabel}
            </Link>
          </Button>
        </div>
      )}
    </header>
  )
}
