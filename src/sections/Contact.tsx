'use client'
import { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState<string|null>(null)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      const j = await res.json()
      setStatus(j.message)
    } catch {
      setStatus('Error sending message.')
    }
  }

  return (
    <section className="section container mx-auto px-6" id="contact">
      <h2 className="text-2xl font-bold mb-6">Contact</h2>
      <form className="card grid gap-4" onSubmit={onSubmit}>
        <input name="name" placeholder="Your name" className="border rounded px-3 py-2" required />
        <input type="email" name="email" placeholder="Your email" className="border rounded px-3 py-2" required />
        <textarea name="message" placeholder="Your message" rows={5} className="border rounded px-3 py-2" required />
        <button type="submit" className="btn-primary w-fit">Send</button>
        {status && <p className="text-sm opacity-80">{status}</p>}
      </form>
    </section>
  )
}
