import { FinalCTA } from '../components/sections/FinalCTA'
import { Footer } from '../components/sections/Footer'
import { Hero } from '../components/sections/Hero'
import { InteractiveDemo } from '../components/sections/InteractiveDemo'
import { Navbar } from '../components/sections/Navbar'
import { ProductShowcase } from '../components/sections/ProductShowcase'
import { Workflow } from '../components/sections/Workflow'

export function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductShowcase />
        <InteractiveDemo />
        <Workflow />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
