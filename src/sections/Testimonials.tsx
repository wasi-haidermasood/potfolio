export default function Testimonials() {
  const testimonials = [
    { quote: "Great developer!", author: "Client A" },
    { quote: "Clean code and design.", author: "Client B" },
  ]
  return (
    <section className="section container mx-auto px-6" id="testimonials">
      <h2 className="text-2xl font-bold mb-6">Testimonials</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {testimonials.map((t, i) => (
          <div key={i} className="card">
            <p className="italic">“{t.quote}”</p>
            <p className="mt-3 text-sm opacity-70">— {t.author}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
