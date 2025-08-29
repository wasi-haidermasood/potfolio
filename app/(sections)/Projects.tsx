'use client'
import { projects } from '../config/projects'
import ProjectCard from '../../components/ProjectCard'
import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const tags = ['All', ...Array.from(new Set(projects.flatMap(p => p.tags)))]

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Selected Work</h2>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border px-3 py-2">
            {tags.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <motion.div initial="hidden" animate="visible" variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08 } }
        }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.filter(p => filter === 'All' || p.tags.includes(filter)).map((p, i) => (
            <motion.div key={i} whileHover={{ y: -6 }}>
              <ProjectCard p={p} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
