import { useEffect, useRef } from 'react'
import { Analytics } from '@vercel/analytics/react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current

    const moveCursor = (e) => {
      if (cursor) {
        cursor.style.left = e.clientX - 6 + 'px'
        cursor.style.top = e.clientY - 6 + 'px'
      }
      if (follower) {
        follower.style.left = e.clientX - 18 + 'px'
        follower.style.top = e.clientY - 18 + 'px'
      }
    }

    window.addEventListener('mousemove', moveCursor)
    return () => window.removeEventListener('mousemove', moveCursor)
  }, [])

  return (
    <div className="relative min-h-screen bg-surface noise">
      <div ref={cursorRef} className="cursor" />
      <div ref={followerRef} className="cursor-follower" />
      <div className="fixed inset-0 grid-bg pointer-events-none" />
      <div className="fixed inset-0 mesh-gradient pointer-events-none" />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
      <Analytics />
    </div>
  )
}

export default App