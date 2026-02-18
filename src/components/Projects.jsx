import { useRef, useState, useEffect } from 'react'
import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    title: 'DSA - Memory Training Game',
    description: 'An interactive Java-based desktop application that enhances memory and focus. Players memorize and replicate increasingly complex sequences of highlighted cards on a 3x3 grid. Built with pure Java for our Data Structures and Algorithms course.',
    tags: ['Java', 'DSA', 'OOP', 'GUI'],
    github: 'https://github.com/ccspalanca/MemoryTrainingGame_DSA',
    live: null,
    image: '/memorytraininggame.png',
  },
  {
    title: 'Mirai未来 — Anime Facebook Page',
    description: 'Founder and creator of an anime content page that grew to 80K+ followers. Features lyrical anime edits and creative content made alongside a team of passionate content creators. Currently on hiatus to focus on studies.',
    tags: ['Content Creation', 'Video Editing', 'Social Media'],
    github: null,
    live: 'https://www.facebook.com/MiraiOfficialPh',
    image: '/miraipage.png',
  },
  {
    title: 'WEBSYS - Data Table Project',
    description: 'A web systems project featuring a login system and dynamic data table management.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/ccspalanca/TiringShtDataTable',
    live: 'https://ccspalanca.github.io/TiringShtDataTable/',
    image: '/datatableproject.png',
  },
  {
    title: 'FindAStay — Dorm Finder App',
    description: 'An interactive app that helps students find the nearest dorms and boarding houses near their university. Features a prototype map that locates your position and pins available partner accommodations nearby.',
    tags: ['Figma', 'UI/UX', 'Prototype', 'Maps'],
    github: null,
    live: 'https://www.figma.com/make/2UhDdi9TJgMXucX4i0azup/FindAStay-App-UI-Design?p=f&t=VyQCtr7ZIYGq7xWP-0&fullscreen=1',
    image: '/findastay.png',
  },
]

function useInView(ref) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])
  return inView
}

function ProjectCard({ project, index, inView }) {
  return (
    <div
      className="group card-glass hover:border-primary-500/40 transition-all duration-500 overflow-hidden flex flex-col"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(40px)',
        transition: `opacity 0.7s ease ${index * 100}ms, transform 0.7s ease ${index * 100}ms, border-color 0.3s`
      }}
    >
      <div className="relative w-full h-48 overflow-hidden bg-primary-900/40">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-primary-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center text-white hover:bg-primary-600/60 transition-all duration-200">
              <Github size={18} />
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center text-white hover:bg-primary-600/60 transition-all duration-200">
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display font-bold text-base text-white mb-2 group-hover:text-primary-300 transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-white/50 text-sm font-body leading-relaxed mb-4 flex-1">
          {project.description}
        </p>
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
          <div className="flex gap-2">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="w-7 h-7 flex items-center justify-center rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-all duration-200">
                <Github size={14} />
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                className="w-7 h-7 flex items-center justify-center rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-all duration-200">
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref)

  return (
    <section id="projects" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-primary-400 font-mono text-sm">03.</span>
          <h2 className="section-heading text-white">Projects</h2>
          <div className="flex-1 h-px bg-white/5 max-w-xs" />
        </div>
        <p className="text-white/40 font-body mb-16 ml-8">Things I've built and am proud of</p>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} inView={inView} />
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="https://github.com/ccspalanca" target="_blank" rel="noopener noreferrer" className="btn-outline">
            <Github size={16} />
            See more on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}