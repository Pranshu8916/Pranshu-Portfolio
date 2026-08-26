import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Conclusion from './components/Conclusion'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-[#0a0f1d] min-h-screen text-white font-sans selection:bg-purple-500/30">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        <Conclusion />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
