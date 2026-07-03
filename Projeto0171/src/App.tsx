import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { LogoCloud } from './components/LogoCloud'
import { Benefits } from './components/Benefits'
import { HowItWorks } from './components/HowItWorks'
import { AthenaSection } from './components/AthenaSection'
import { SmartMap } from './components/SmartMap'
import { Stats } from './components/Stats'
import { Comparison } from './components/Comparison'
import { Testimonials } from './components/Testimonials'
import { Pricing } from './components/Pricing'
import { Guarantee } from './components/Guarantee'
import { FAQ } from './components/FAQ'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <Hero />
        <LogoCloud />
        <Benefits />
        <HowItWorks />
        <AthenaSection />
        <SmartMap />
        <Stats />
        <Comparison />
        <Testimonials />
        <Pricing />
        <Guarantee />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
