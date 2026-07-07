import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import './Hero.css'

export default function Hero() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleViewWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleDownloadResume = () => {
    document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero">
      <div className="hero__container container">
        <div className="hero__content">
          <motion.div
            className="hero__badge"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            <span className="hero__badge-dot" />
            Available for freelance work
          </motion.div>

          <motion.h1
            className="hero__headline"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            Turning complex ideas into{' '}
            <span className="hero__headline--accent">intuitive</span>, useful products.
          </motion.h1>

          <motion.p
            className="hero__copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.5 }}
          >
            Product Designer. Web &middot; Mobile &middot; Design Systems &middot; Development.
          </motion.p>

          <motion.div
            className="hero__cta"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <button type="button" className="hero__btn hero__btn--primary" onClick={handleViewWork}>
              View Work
            </button>
            <button type="button" className="hero__btn hero__btn--secondary" onClick={handleDownloadResume}>
              Download Resume
            </button>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="hero__scroll-indicator"
        animate={{
          opacity: scrolled ? 0 : [1, 0.3, 1],
        }}
        transition={{
          opacity: {
            duration: scrolled ? 0.3 : 2,
            repeat: scrolled ? 0 : Infinity,
            repeatType: 'loop',
          },
        }}
      >
        <span className="hero__scroll-line" />
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 6l4 4 4-4" />
        </svg>
      </motion.div>
    </section>
  )
}
