import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Github, Linkedin, Twitter, Mail, Instagram, Facebook } from 'lucide-react'

import { Link } from 'react-scroll'

const roles = ['Frontend Developer', 'UI/UX Enthusiast', 'Student Developer', 'React Developer', 'Video Editor', 'Vibe Coder']

const socials = [
  { icon: Github, href: 'https://github.com/ccspalanca', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://x.com/ChesterPalanca', label: 'Twitter' },
  { icon: Instagram, href: 'https://www.instagram.com/chesterpalanca/', label: 'Instagram' },
  { icon: Facebook, href: 'https://www.facebook.com/chesterpcf', label: 'Facebook' },
  { icon: Mail, href: 'mailto:chester23cp@gmail.com', label: 'Email' },
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const current = roles[roleIndex]
    if (!isDeleting && displayed === current) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 2000)
      return
    }
    if (isDeleting && displayed === '') {
      setIsDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
      return
    }
    const speed = isDeleting ? 50 : 90
    timeoutRef.current = setTimeout(() => {
      setDisplayed(isDeleting
        ? current.slice(0, displayed.length - 1)
        : current.slice(0, displayed.length + 1)
      )
    }, speed)
    return () => clearTimeout(timeoutRef.current)
  }, [displayed, isDeleting, roleIndex])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-primary-600/10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-60 h-60 bg-accent/8 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '2s' }} />

      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-900/60 border border-primary-700/50 text-primary-300 text-sm font-mono mb-8 fade-in-up">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for opportunities
        </div>

        <h1 className="font-display font-black leading-tight mb-4">
          <span className="block text-white/40 text-xl md:text-2xl font-body font-light tracking-widest uppercase mb-2 fade-in-up">
            Hello, World! I'm
          </span>
          <span className="block text-5xl md:text-7xl lg:text-8xl text-white fade-in-up" style={{ animationDelay: '0.2s' }}>
            Chester
          </span>
          <span className="block text-3xl md:text-5xl lg:text-6xl mt-2 fade-in-up" style={{ animationDelay: '0.3s' }}>
            <span className="text-primary-400">{displayed}</span>
            <span className="typing-cursor text-primary-400">|</span>
          </span>
        </h1>

        <p className="mt-6 text-white/50 font-body text-lg max-w-xl mx-auto leading-relaxed fade-in-up" style={{ animationDelay: '0.4s' }}>
          A passionate student developer who builds clean, functional, and delightful web experiences. Always learning, always creating.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 fade-in-up" style={{ animationDelay: '0.5s' }}>
          <Link to="projects" smooth duration={600} offset={-80}>
            <button className="btn-primary glow-blue">
              View My Work <ArrowDown size={16} />
            </button>
          </Link>
          <Link to="contact" smooth duration={600} offset={-80}>
            <button className="btn-outline">Let's Talk</button>
          </Link>
        </div>

        <div className="mt-12 flex items-center justify-center gap-3 fade-in-up" style={{ animationDelay: '0.6s' }}>
          {socials.map(({ icon: Icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
              className="w-11 h-11 rounded-xl bg-white/5 hover:bg-primary-600/30 border border-white/10 hover:border-primary-500/50 flex items-center justify-center text-white/50 hover:text-primary-300 transition-all duration-300 hover:-translate-y-1">
              <Icon size={17} />
            </a>
          ))}
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 text-xs font-mono">
          <span>scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-primary-500/50 to-transparent" />
        </div>
      </div>
    </section>
  )
}