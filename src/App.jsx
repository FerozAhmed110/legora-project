import Navbar from './components/Navbar'
import Hero from './components/Hero'
import LogoStrip from './components/LogoStrip'
import AOS from './components/AOS'
import Products from './components/Products'
import PracticeAreas from './components/PracticeAreas'
import Stats from './components/Stats'
import ROIStats from './components/ROIStats'
import Vision from './components/Vision'
import Security from './components/Security'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoStrip />
        <AOS />
        <Products />
        <PracticeAreas />
        <Stats />
        <ROIStats />
        <Vision />
        <Security />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
