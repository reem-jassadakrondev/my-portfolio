import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { HeroSection } from '../sections/HeroSection'
import { TechMarquee } from '../sections/TechMarquee'
import { WorkSection } from '../sections/WorkSection'
import { PricingSection } from '../sections/PricingSection'
import { ProcessSection } from '../sections/ProcessSection'
import { AboutSection } from '../sections/AboutSection'
import { ContactSection } from '../sections/ContactSection'

export function Home() {
  const { hash } = useLocation()

  // Arriving from another route via /#section — scroll once the page has rendered
  useEffect(() => {
    if (!hash) return
    const id = setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    }, 60)
    return () => clearTimeout(id)
  }, [hash])

  return (
    <main>
      <HeroSection />
      <TechMarquee />
      <WorkSection />
      <PricingSection />
      <ProcessSection />
      <AboutSection />
      <ContactSection />
    </main>
  )
}
