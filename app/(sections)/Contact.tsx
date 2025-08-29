'use client'
import { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    try {
      // Fake delay to simulate "sending"
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setStatus("✅ Message sent successfully! (Demo mode)")
      e.currentTarget.reset()
    } catch (err) {
      setStatus("❌ Failed to send.")
    } finally {
      setTimeout(() => setStatus(null), 3500)
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container max-w-xl">
        <h2 className="text-3xl font-bold mb-4">Let's Work Together</h2>
        <form onSubmit={onSubmit} className="grid gap-4">
          <input
            name="name"
            placeholder="Your name"
            required
            className="border rounded-xl px-3 py-2"
          />
          <input
            name="email"
            placeholder="Your email"
            type="email"
            required
            className="border rounded-xl px-3 py-2"
          />
          <textarea
            name="message"
            placeholder="Your message"
            rows={5}
            required
            className="border rounded-xl px-3 py-2"
          />
          <button className="btn btn-primary w-fit" disabled={loading}>
            {loading ? 'Sending...' : 'Send Message'}
          </button>
          {status && <p className="text-sm opacity-80">{status}</p>}
        </form>
      </div>
    </section>
  )
}
