import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import FadeIn from './components/FadeIn'

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <FadeIn><About /></FadeIn>
      <FadeIn><Skills /></FadeIn>
      <FadeIn><Projects /></FadeIn>
      <FadeIn><Experience /></FadeIn>
      <FadeIn><Contact /></FadeIn>
    </div>
  )
}

export default App