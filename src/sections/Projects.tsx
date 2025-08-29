'use client'
import { useState } from 'react'
import { projects } from '../data/projects'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const tags = ['All', ...new Set(projects.flatMap(p => p.tags))]
  const filtered = projects.filter(p => filter === 'All' || p.tags.includes(filter))

  return (
    <section className="section container mx-auto px-6" id="projects">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Projects</h2>
        <select value={filter} onChange={e => setFilter(e.target.value)} className="border rounded px-3 py-2">
          {tags.map(t => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p, i) => (
          <div key={i} className="card">
            {p.image && <img src={p.image} alt={p.title} className="rounded mb-4" />}
            <h3 className="font-semibold">{p.title}</h3>
            <p className="opacity-80">{p.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
