import { useState } from 'react'
import Navbar from './components/navbar.jsx'
import Accueil from "./views/accueil.jsx"
import About from "./views/about.jsx"
import Skills from "./views/skills.jsx"
import Project from "./views/project.jsx"
import Contact from "./views/contact.jsx"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar />
    <Accueil />
    <About />
    <Skills />
    <Project />
    <Contact />
    </>
  )
}

export default App
