import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Footer from './components/Footer'
import Contact from './components/Contact'


function App() {

  return (
    <>
  <Navbar />
  <Hero />
  <Services />
  <Contact />
  <Footer />
    </>
  )
}

export default App
