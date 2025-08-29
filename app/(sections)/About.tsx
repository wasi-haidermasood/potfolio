'use client'
import { site } from '../config/site'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="section bg-zinc-50 dark:bg-zinc-900">
      <div className="container grid md:grid-cols-2 gap-8 items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="p-4">
          <div className="card p-6">
            <img src="/avatar.jpg" alt="Wasi" className="w-full h-72 object-cover rounded-xl mb-4" />
            <p className="text-sm opacity-70">Based in {site.location}</p>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="p-4">
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <p className="opacity-80 mb-4">
            I'm {site.name}, a {site.role} I’m an 18-year-old Full-Stack Developer and Business Owner passionate about building modern, scalable web applications.
From crafting elegant front-end interfaces to engineering powerful back-end systems, I love creating products that solve real problems and deliver impact.

Beyond development, I’m also an entrepreneur — running my own business where I combine tech, strategy, and design to bring ideas to life.
My focus is always on innovation, clean design, and future-proof solutions.

When I’m not coding, you’ll usually find me exploring new technologies, refining my skills, or brainstorming business strategies that push boundaries.
          </p>
          <div className="flex gap-3">
            <a href={site.resumeUrl} className="btn btn-primary">Download Resume</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
