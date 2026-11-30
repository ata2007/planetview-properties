import { useState } from 'react'
import DemoRibbon from './components/DemoRibbon.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import SearchBar from './components/SearchBar.jsx'
import FeaturedProperties from './components/FeaturedProperties.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import LocationExamples from './components/LocationExamples.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'

export default function App() {
  const [filters, setFilters] = useState({ location: 'All areas', type: 'All types' })
  const [selectedProperty, setSelectedProperty] = useState(null)

  return (
    <div className="min-h-screen bg-white font-sans text-slate-700 antialiased">
      <DemoRibbon />
      <Navbar />
      <main>
        <Hero />
        <SearchBar onSearch={setFilters} />
        <FeaturedProperties
          filters={filters}
          onEnquire={setSelectedProperty}
        />
        <About />
        <Services />
        <WhyChooseUs />
        <LocationExamples />
        <Contact selectedProperty={selectedProperty} />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
