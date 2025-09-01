'use client'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container max-w-xl">
        <h2 className="text-3xl font-bold mb-4">Let's Work Together</h2>
        <form className="grid gap-4">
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
          <button className="btn btn-primary w-fit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}
