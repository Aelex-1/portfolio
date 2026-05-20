import { useEffect, useState } from 'react'
import './App.css'
import { Navbar } from './layouts/Navbar'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Experience } from './sections/Experience'
import { Projects } from './sections/Projects'
import { Credentials } from './sections/Credentials'
import { Contact } from './sections/Contact'
import { Footer } from './layouts/Footer'
import { BackToTop } from './components/BackToTop'
import { Guide } from './Guide'


function App() {

  return (
    <div className='min-h-screen overflow-x-hidden'>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Credentials />
        <Contact />
        <Footer />
      </main>
      <BackToTop />
    </div>
  )
}



export default App
