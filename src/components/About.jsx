import { useEffect, useRef, useState } from 'react'
import { MapPin, GraduationCap, Coffee, Code, Heart } from 'lucide-react' // ✅ REMOVED: User (no longer needed)

// ✏️ EDIT THESE facts to match your real info
const facts = [
  { icon: MapPin, label: 'Location', value: 'Philippines 🇵🇭' },
  { icon: GraduationCap, label: 'Education', value: 'BS Information Technology' },
  { icon: Coffee, label: 'Fuel', value: 'Milktea + Music' },
  { icon: Code, label: 'Passion', value: 'Clean, readable code' },
  { icon: Heart, label: 'Hobbies', value: 'Gaming, Sports, Gym' },
]

function useInView(ref) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])
  return inView
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref)

  return (
    <section id="about" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-16">
          <span className="text-primary-400 font-mono text-sm">01.</span>
          <h2 className="section-heading text-white">About Me</h2>
          <div className="flex-1 h-px bg-white/5 max-w-xs" />
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className={`relative transition-all duration-1000 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}>
            <div className="relative w-72 h-72 mx-auto lg:mx-0">
              <div className="absolute -inset-4 rounded-3xl border border-primary-500/20 rotate-3" />
              <div className="absolute -inset-4 rounded-3xl border border-accent/10 -rotate-3" />
              <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-primary-900/80 to-card border border-white/10 flex items-center justify-center overflow-hidden">
                
                {/* ✅ CHANGED: Replaced the placeholder icon with your actual photo */}
                <img src="/Aboutmepfp.jpg" alt="Your Name" className="w-full h-full object-cover" />

              </div>
              {/* ✏️ EDIT: Change the text below to what you're currently learning */}
              <div className="absolute -bottom-4 -right-4 card-glass px-4 py-2 glow-blue">
                <p className="font-mono text-xs text-accent">currently_learning</p>
                <p className="font-display font-semibold text-white text-sm">React, Vite & Node</p>
              </div>
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'}`}>
            {/* ✏️ EDIT: Change the heading to describe yourself */}
            <h3 className="font-display font-bold text-2xl text-white mb-4">
              Passionate developer with a <span className="text-primary-400">creative mindset</span>
            </h3>

            {/* ✏️ EDIT: Replace these paragraphs with your own bio */}
            <div className="space-y-4 text-white/60 font-body leading-relaxed">
              <p>I'm a student developer from the Philippines who is still on the exciting journey of learning. I'm passionate about web development and constantly improving my skills every single day.</p>
              <p>When I'm not coding, I enjoy gaming, exploring new music, watching movies/animes, and diving deep into design concepts. I believe that great software is both functional <em>and</em> beautiful.</p>
              <p>I'm always eager to learn new technologies and collaborate on exciting projects. Currently on my journey to become a full-stack developer!</p>
            </div>

            {/* ✏️ EDIT: Update the facts array at the top of this file to match your real info */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {facts.map(({ icon: Icon, label, value }, i) => (
                <div key={label}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5 hover:border-primary-500/30 hover:bg-primary-900/20 transition-all duration-300"
                  style={{ transitionDelay: `${i * 100 + 400}ms`, opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(10px)' }}>
                  <div className="w-8 h-8 rounded-lg bg-primary-900/60 flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-primary-400" />
                  </div>
                  <div>
                    <p className="text-white/30 text-xs font-mono">{label}</p>
                    <p className="text-white/80 text-sm font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}