export default function Testimonials() {
  const items = [
    { quote: "Amazing developer!", author: "Client A" },
    { quote: "Delivered on time.", author: "Client B" },
  ]
  return (
    <section className="section bg-gradient-to-r from-zinc-100 to-zinc-200 dark:from-zinc-900 dark:to-zinc-800">
      <div className="container mx-auto grid md:grid-cols-2 gap-6">
        {items.map((t, i) => (
          <div key={i} className="p-6 rounded-xl shadow bg-white dark:bg-zinc-800">
            <p className="italic">“{t.quote}”</p>
            <p className="mt-4 text-sm opacity-70">— {t.author}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
