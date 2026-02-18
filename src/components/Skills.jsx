import { useEffect, useRef, useState } from 'react'

const skillCategories = [
  {
    title: 'Frontend', color: '#3b82f6',
    skills: [
      { name: 'React.js', level: 75 },
      { name: 'JavaScript (ES6+)', level: 80 },
      { name: 'HTML & CSS', level: 90 },
      { name: 'Tailwind CSS', level: 70 },
    ],
  },
  {
    title: 'Backend', color: '#06b6d4',
    skills: [
      { name: 'Node.js', level: 55 },
      { name: 'Express.js', level: 50 },
      { name: 'MySQL', level: 60 },
      { name: 'REST APIs', level: 60 },
    ],
  },
  {
    title: 'Tools & Others', color: '#f59e0b',
    skills: [
      { name: 'Git & GitHub', level: 70 },
      { name: 'VS Code', level: 85 },
      { name: 'Figma', level: 50 },
      { name: 'Command Line', level: 60 },
    ],
  },
]

const techBadges = ['React', 'JavaScript', 'Node.js', 'MySQL', 'HTML5', 'CSS3', 'Tailwind', 'Git', 'Express', 'Vite', 'Figma', 'REST API']

function useInView(ref) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])
  return inView
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref)

  return (
    <section id="skills" className="py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-950/30 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-primary-400 font-mono text-sm">02.</span>
          <h2 className="section-heading text-white">Skills & Tech</h2>
          <div className="flex-1 h-px bg-white/5 max-w-xs" />
        </div>
        <p className="text-white/40 font-body mb-16 ml-8">Tools and technologies I work with</p>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((cat, ci) => (
            <div key={cat.title} className="card-glass p-6 hover:border-primary-500/30 transition-all duration-500"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(30px)',
                transition: `opacity 0.7s ease ${ci * 100}ms, transform 0.7s ease ${ci * 100}ms, border-color 0.3s`
              }}>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                <h3 className="font-display font-bold text-white">{cat.title}</h3>
              </div>
              <div className="space-y-5">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white/70 text-sm font-body">{skill.name}</span>
                      <span className="text-xs font-mono" style={{ color: cat.color }}>{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div className="skill-bar-fill"
                        style={{
                          width: inView ? `${skill.level}%` : '0%',
                          background: `linear-gradient(90deg, ${cat.color}aa, ${cat.color})`,
                        }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-white/30 font-mono text-sm mb-6">// tech stack</p>
          <div className="flex flex-wrap justify-center gap-3">
            {techBadges.map((tech, i) => (
              <span key={tech} className="tag hover:bg-primary-700/40 hover:border-primary-500/60 hover:text-primary-200 transition-all duration-300 hover:-translate-y-0.5 cursor-default"
                style={{ opacity: inView ? 1 : 0, transition: `opacity 0.5s ease ${i * 50 + 600}ms` }}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}