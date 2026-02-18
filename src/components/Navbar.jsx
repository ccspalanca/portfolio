import { useState, useEffect } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { Link } from 'react-scroll'

const navItems = [
  { label: 'About', to: 'about' },
  { label: 'Skills', to: 'skills' },
  { label: 'Projects', to: 'projects' },
  { label: 'Contact', to: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-surface/80 backdrop-blur-xl border-b border-white/5 py-3' : 'bg-transparent py-5'
    }`}>
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link to="hero" smooth duration={600} className="cursor-pointer">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
              <span className="font-display font-black text-white text-sm">P</span>
            </div>
            <span className="font-display font-bold text-white tracking-tight">
              Portfolio<span className="text-primary-400">.</span>
            </span>
          </div>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link to={item.to} smooth duration={600} offset={-80} className="nav-link cursor-pointer">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a href="/resume.pdf" download className="btn-outline text-sm py-2 px-4">
            <Download size={15} />
            Resume
          </a>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white/70 hover:text-white transition-colors">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-surface/95 backdrop-blur-xl border-t border-white/5 px-6 py-4">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} smooth duration={600} offset={-80}
                  onClick={() => setMenuOpen(false)} className="nav-link cursor-pointer block py-1">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}