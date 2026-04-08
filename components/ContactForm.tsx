'use client'

import { FormEvent, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface ContactFormProps {
  recipientEmail?: string
}

export default function ContactForm({
  recipientEmail = 'hello@zenmatyoga.com',
}: Partial<ContactFormProps>) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [goal, setGoal] = useState('')
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!name || !email || !goal) return
    const subject = encodeURIComponent('ZenMat Trial Request - ' + name)
    const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\nGoal: ' + goal + '\nMessage: ' + message)
    window.location.href = 'mailto:' + recipientEmail + '?subject=' + subject + '&body=' + body
    setSuccess('Thanks! Your mail app opened with your trial booking details.')
    setName('')
    setEmail('')
    setGoal('')
    setMessage('')
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-xl border bg-card p-6">
      <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required />
      <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email address" required />
      <Input value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="Primary goal (mobility, strength, stress relief)" required />
      <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Anything you'd like us to know?" className="min-h-[110px] w-full rounded-md border bg-background px-3 py-2 text-sm" />
      <p className="text-xs text-muted-foreground">By submitting, you agree to be contacted about classes and trial offers.</p>
      <Button type="submit" className="w-full bg-[#FF2E00] text-white hover:bg-[#ff4f29]">Book Free Trial</Button>
      {success && <p className="rounded-md bg-green-100 px-3 py-2 text-sm text-green-700">{success}</p>}
    </form>
  )
}
