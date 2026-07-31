import { useState, useEffect } from 'react'

function Navbar() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  return (
    <nav className="fixed top-0 w-full bg-slate-900/90 dark:bg-slate-900/90 backdrop-blur-sm z-50 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-slate-900 dark:text-white font-bold text-lg hover:opacity-80 transition">EAH</a>
        <div className="hidden md:flex gap-6 text-slate-300 items-center">
          <a href="#about" className="hover:text-white transition">About</a>
          <a href="#skills" className="hover:text-white transition">Skills</a>
          <a href="#projects" className="hover:text-white transition">Projects</a>
          <a href="#experience" className="hover:text-white transition">Experience</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
          <button
            onClick={() => setIsDark(!isDark)}
            className="bg-slate-800 px-3 py-1 rounded-full text-sm hover:bg-slate-700 transition"
          >
            {isDark ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar