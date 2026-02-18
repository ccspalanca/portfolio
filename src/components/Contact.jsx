import { useState, useRef, useEffect } from 'react'
import { Mail, Send, MapPin, Github, Linkedin, CheckCircle, AlertCircle, Facebook } from 'lucide-react'
import emailjs from '@emailjs/browser'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

function useInView(ref) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true)
      },
      { threshold: 0.15 }
    )

    if (ref.current) observer.observe(ref.current)

    return () => observer.disconnect()
  }, [ref])

  return inView
}

export default function Contact() {
  const ref = useRef(null)
  const formRef = useRef(null)
  const inView = useInView(ref)

  // ✅ STATE MUST MATCH EMAILJS VARIABLES
  const [form, setForm] = useState({
    name: '',
    email: '',
    title: '',
    message: ''
  })

  const [status, setStatus] = useState(null)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      )

      setStatus('success')

      // ✅ Reset form
      setForm({
        name: '',
        email: '',
        title: '',
        message: ''
      })

      setTimeout(() => setStatus(null), 5000)

    } catch (error) {
      console.error('EmailJS error:', error)
      setStatus('error')
      setTimeout(() => setStatus(null), 5000)
    }
  }

  const inputClass = `
    w-full bg-transparent border border-white/10 
    hover:border-primary-500/40 focus:border-primary-500
    focus:outline-none rounded-xl px-4 py-3 
    text-white placeholder-white/25 
    text-sm transition-all duration-300
  `

  return (
    <section id="contact" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">

        <div className="flex items-center gap-3 mb-4">
          <span className="text-primary-400 font-mono text-sm">04.</span>
          <h2 className="text-3xl font-bold text-white">Get In Touch</h2>
          <div className="flex-1 h-px bg-white/5 max-w-xs" />
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-5 gap-16 mt-16"
        >

          {/* LEFT SIDE */}
          <div
            className="lg:col-span-2 space-y-8"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateX(-30px)',
              transition: 'opacity 0.8s ease, transform 0.8s ease'
            }}
          >

            <div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Let's work <span className="text-primary-400">together</span>
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                I'm open to freelance projects and collaborations.
                If you have a project in mind or just want to say hi,
                my inbox is always open!
              </p>
            </div>

            <div className="space-y-4">

              <a href="mailto:chester23cp@gmail.com" className="flex items-center gap-3">
                <Mail size={18} className="text-primary-400" />
                <div>
                  <p className="text-white/30 text-xs">Email</p>
                  <p className="text-white/80 text-sm">chester23cp@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-primary-400" />
                <div>
                  <p className="text-white/30 text-xs">Location</p>
                  <p className="text-white/80 text-sm">Davao, Philippines 🇵🇭</p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE - FORM */}
          <div
            className="lg:col-span-3"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateX(30px)',
              transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s'
            }}
          >

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl space-y-5"
            >

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-white/40 text-xs mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"               // ✅ must match {{name}}
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-white/40 text-xs mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"             // ✅ must match {{email}}
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className={inputClass}
                  />
                </div>

              </div>

              <div>
                <label className="block text-white/40 text-xs mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="title"               // ✅ must match {{title}}
                  value={form.title}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-white/40 text-xs mb-2">
                  Message *
                </label>
                <textarea
                  name="message"             // ✅ must match {{message}}
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* STATUS */}
              {status === 'success' && (
                <div className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 border border-green-400/20 rounded-xl px-4 py-3">
                  <CheckCircle size={16} />
                  Message sent successfully!
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">
                  <AlertCircle size={16} />
                  Something went wrong.
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full bg-primary-600 hover:bg-primary-500 transition-colors text-white py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending...' : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>

            </form>

          </div>
        </div>
      </div>
    </section>
  )
}
