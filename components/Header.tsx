'use client'
import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/60 dark:bg-zinc-900/60 border-b border-zinc-200/50 dark:border-zinc-800/50">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="font-semibold text-lg text-brand">Wasi Haider</Link>
        <nav className="hidden md:flex items-center gap-6">
          <a href="#projects" className="hover:opacity-80">Work</a>
          <a href="#about" className="hover:opacity-80">About</a>
          <a href="#contact" className="hover:opacity-80">Contact</a>
          <a href="/resume.pdf" className="ml-2 px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700">Resume</a>
        </nav>
        <div className="md:hidden">
          <button aria-label="Open menu" className="px-3 py-2 rounded-lg">☰</button>
        </div>
      </div>
    </header>
  )
}
