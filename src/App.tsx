import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import Contact from './components/Contact'
import { LanguageProvider } from './context/LanguageContext'

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gray-900 text-white">
        <Navbar />
        <Hero />
        <Services />
        <Projects />
        <TechStack />
        <Contact />
      </div>
    </LanguageProvider>
  )
}

export default App