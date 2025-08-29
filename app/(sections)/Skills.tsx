export default function Skills() {
  const skills = [
    { label: 'React', level: 90 },
    { label: 'Next.js', level: 85 },
    { label: 'Tailwind', level: 88 },
    { label: 'TypeScript', level: 82 },
  ]

  return (
    <section className="section">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold mb-6">Skills</h2>
        <div className="space-y-4">
          {skills.map(s => (
            <div key={s.label}>
              <div className="flex justify-between text-sm mb-1">
                <span>{s.label}</span><span>{s.level}%</span>
              </div>
              <div className="h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-brand" style={{ width: `${s.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
