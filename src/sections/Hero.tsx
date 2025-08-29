import { site } from '../data/site'

export default function Hero() {
  return (
    <section className="section bg-gradient-to-r from-primary to-purple-500 text-white text-center">
      <h1 className="text-4xl md:text-6xl font-extrabold">{site.hero.headline}</h1>
      <p className="mt-4 text-lg opacity-90">{site.hero.subheadline}</p>
      <div className="mt-6 flex justify-center gap-4">
        <a href="#projects" className="btn-primary">{site.hero.ctaPrimary}</a>
        <a href={site.resumeUrl} className="btn bg-white text-primary">{site.hero.ctaSecondary}</a>
      </div>
    </section>
  )
}
