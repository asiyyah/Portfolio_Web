import { useState, useEffect } from 'react'
import Nav from './components/Nav/Nav'
import Hero from './components/Hero/Hero'
import WorkGrid from './components/WorkGrid/WorkGrid'
import About from './components/About/About'
import Tools from './components/Tools/Tools'
import Process from './components/Process/Process'

const STORAGE_KEY = 'ashiat-portfolio-theme'

function getInitialTheme() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) return saved
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark'
      localStorage.setItem(STORAGE_KEY, next)
      return next
    })
  }

  return (
    <div id="top">
      <Nav theme={theme} onToggle={toggleTheme} />
      <Hero />
      <WorkGrid />
      <Process />
      <About />
      <Tools />
    </div>
  )
}

export default App
