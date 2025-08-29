export default function Skills() {
  const skills = [
    { label: 'Next.js', level: 90 },
    { label: 'React', level: 88 },
    { label: 'TailwindCSS', level: 85 },
  ]

  return (
    <section className="section container mx-auto px-6" id="skills">
      <h2 className="text-2xl font-bold mb-6">Skills</h2>
      <div className="space-y-4">
        {skills.map(s => (
          <div key={s.label}>
            <div className="flex justify-between mb-1 text-sm">
              <span>{s.label}</span><span>{s.level}%</span>
            </div>
            <div className="h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-purple-500" style={{ width: s.level+'%' }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
