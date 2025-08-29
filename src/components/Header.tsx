'use client'
import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'

export default function Header() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur border-b border-zinc-200 dark:border-zinc-800">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <a href="#" className="font-bold text-xl">Portfolio</a>
        <nav className="hidden md:flex gap-6">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="btn"
        >
          {theme === 'light' ? <Moon size={18}/> : <Sun size={18}/>}
        </button>
      </div>
    </header>
  )
}
