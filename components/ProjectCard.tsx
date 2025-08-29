'use client'
import { motion } from 'framer-motion'
import type { Project } from '../app/config/projects'

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <motion.article whileHover={{ y: -6 }} className="rounded-xl overflow-hidden shadow-sm bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700">
      {p.image && <img src={p.image} alt={p.title} className="w-full h-44 object-cover" />}
      <div className="p-5">
        <h3 className="text-lg font-semibold">{p.title}</h3>
        <p className="mt-2 text-sm opacity-80">{p.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.tags.map((t, i) => (
            <span key={i} className="text-xs px-2 py-1 rounded-full bg-zinc-100 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200">{t}</span>
          ))}
        </div>
        <div className="mt-4 flex gap-2">
          {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-sm font-medium underline">Live</a>}
          {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="text-sm text-zinc-500 dark:text-zinc-400">Code</a>}
        </div>
      </div>
    </motion.article>
  )
}
