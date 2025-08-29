import { site } from '../data/site'

export default function About() {
  return (
    <section className="section container mx-auto px-6" id="about">
      <div className="card">
        <h2 className="text-2xl font-bold mb-4">About Me</h2>
        <p>I'm {site.name}, a {site.role} based in {site.location}. Customize this text in <code>src/data/site.ts</code>.</p>
      </div>
    </section>
  )
}
