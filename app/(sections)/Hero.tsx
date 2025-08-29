'use client'
import { motion } from 'framer-motion'
import { site } from '../config/site'

export default function Hero() {
  return (
    <section className="h-screen flex items-center section">
      <div className="container grid md:grid-cols-2 gap-8 items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <p className="text-sm uppercase tracking-widest text-zinc-600">Hello — I am</p>
          <h1 className="mt-3 text-5xl md:text-6xl font-extrabold leading-tight">
            {site.name}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-zinc-700 dark:text-zinc-300">{site.hero.subheadline}</p>
          <div className="mt-6 flex gap-3">
            <a href="#projects" className="btn btn-primary">{site.hero.ctaPrimary}</a>
            <a href={site.resumeUrl} className="btn border border-zinc-200 dark:border-zinc-700">{site.hero.ctaSecondary}</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="flex justify-center md:justify-end">
          <div className="w-full max-w-sm rounded-2xl overflow-hidden card p-4">
            <img src="/avatar.jpg" alt="Wasi" className="w-full h-72 object-cover rounded-xl" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
