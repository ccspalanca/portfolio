import { Heart } from 'lucide-react'
import { Link } from 'react-scroll'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-display font-bold text-white">
              Chester Palanca<span className="text-primary-400">.</span>
            </p>
            <p className="text-white/30 text-sm font-body mt-1">Student Developer · Philippines</p>
          </div>

          <nav className="flex items-center gap-6 text-sm">
            {['about', 'skills', 'projects', 'contact'].map(section => (
              <Link key={section} to={section} smooth duration={600} offset={-80}
                className="text-white/30 hover:text-white/70 capitalize transition-colors duration-200 cursor-pointer font-body">
                {section}
              </Link>
            ))}
          </nav>

          <Link to="hero" smooth duration={800}>
            <button className="w-10 h-10 rounded-xl bg-primary-900/60 border border-primary-700/40 hover:bg-primary-700/40 hover:border-primary-500/60 flex items-center justify-center text-primary-400 transition-all duration-300 hover:-translate-y-0.5">
              ↑
            </button>
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-white/20 text-xs font-mono flex items-center justify-center gap-1">
            Built with <Heart size={11} className="text-primary-500 mx-0.5" fill="currentColor" />
            using React + Vite + Tailwind CSS · {year} · Assisted by AI
          </p>
        </div>
      </div>
    </footer>
  )
}