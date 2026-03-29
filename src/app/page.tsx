import dynamic from 'next/dynamic'
import SmoothScroller from '@/components/SmoothScroller'
import Navigation from '@/components/Navigation'
import ServiceModal from '@/components/ServiceModal'

import Hero from '@/components/Hero'
import Capabilities from '@/components/Capabilities'

import About from '@/components/About'
import HowWeWork from '@/components/HowWeWork'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Preloader from '@/components/Preloader'
import CustomCursor from '@/components/CustomCursor'
import Scene from '@/components/Scene'

export default function Home() {
  return (
    <SmoothScroller>
      <Preloader />
      <CustomCursor />
      
      {/* The Global React Framer-Motion Payload Modal */}
      <ServiceModal />
      <Scene />
      
      <Navigation />

      <main className="relative z-10 bg-transparent w-full shadow-none overflow-x-hidden">
        <Hero />
        
        <Capabilities />
        
        {/* Return to standard flow */}
        <div className="w-full h-px bg-black/10 mt-40" />
        <About />
        <HowWeWork />
        <Contact />
      </main>

      <Footer />
    </SmoothScroller>
  )
}
