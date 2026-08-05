import { useState, useEffect } from 'react'
import { Moon, Sun, Menu, X } from 'lucide-react'

function Navbar() {
  const [isDark, setIsDark] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  const links = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#experience', label: 'Experience' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <nav className="fixed top-0 w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm z-50 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-slate-900 dark:text-white font-bold text-lg hover:opacity-80 transition">
          EAH
        </a>

        <div className="hidden md:flex gap-6 text-slate-600 dark:text-slate-300 items-center">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-slate-900 dark:hover:text-white transition">
              {link.label}
            </a>
          ))}
          <button
            onClick={() => setIsDark(!isDark)}
            className="bg-slate-800 dark:bg-slate-700 text-white w-9 h-9 rounded-full flex items-center justify-center hover:opacity-80 transition"
          >
            {isDark ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>

        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={() => setIsDark(!isDark)}
            className="bg-slate-800 dark:bg-slate-700 text-white w-9 h-9 rounded-full flex items-center justify-center"
          >
            {isDark ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="text-slate-900 dark:text-white w-8 h-8 flex items-center justify-center"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-6 py-4 flex flex-col gap-4 transition-colors">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar