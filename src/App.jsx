import useTheme from './hooks/useTheme'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ThreatTicker from './components/ThreatTicker'
import Services from './components/Services'
import Stats from './components/Stats'
import About from './components/About'
import CaseStudies from './components/CaseStudies'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  const { isDark, toggle } = useTheme()
  return (
    <div className="bg-l-bg dark:bg-c-bg text-l-text dark:text-c-text transition-colors duration-300">
      <Navbar isDark={isDark} onToggle={toggle} />
      <Hero isDark={isDark} />
      <ThreatTicker />
      <Services />
      <Stats />
      <About />
      <CaseStudies />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  )
}
