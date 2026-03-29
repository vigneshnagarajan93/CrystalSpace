'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/store/store'
import Image from 'next/image'

export default function ServiceModal() {
  const { modalOpen, activeService, closeModal } = useStore()

  // Bind Escape key exclusively targeting UI exit
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [closeModal])

  return (
    <AnimatePresence>
      {modalOpen && activeService && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, filter: 'blur(30px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 0.95, filter: 'blur(30px)' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100000] flex items-center justify-center p-4 lg:p-12 cursor-pointer"
          onClick={closeModal}
        >
          {/* Extremely bright glassmorphic blur background masking the DOM */}
          <div className="absolute inset-0 bg-white/70 backdrop-blur-3xl saturate-[1.2]" />
          
          <div 
            className="relative z-10 w-full max-w-7xl h-[85vh] bg-[#f8f9fa] border border-black/10 rounded-[2rem] overflow-hidden flex flex-col lg:flex-row shadow-[0_40px_100px_rgba(0,0,0,0.1)] cursor-auto"
            onClick={(e) => e.stopPropagation()}
            data-cursor="CLOSE"
          >
            {/* Minimalist Close Overlay */}
            <button 
              onClick={closeModal}
              className="absolute top-8 right-8 z-50 text-black/40 hover:text-black transition-colors tracking-widest font-mono text-xs"
            >
              [ESC] CLOSE
            </button>

            {/* Massive Modal Floating Image Container */}
            <div className="w-full lg:w-[55%] h-1/2 lg:h-full relative bg-white border-r border-black/5">
              <Image 
                src={activeService.img} 
                alt={activeService.title} 
                fill 
                className="object-contain p-12 lg:p-24 mix-blend-multiply opacity-90 filter contrast-125 drop-shadow-xl"
              />
            </div>

            {/* Typography & Call to Action Array */}
            <div className="w-full lg:w-[45%] h-1/2 lg:h-full p-12 lg:p-24 flex flex-col justify-center bg-gradient-to-l from-[#ffffff] to-[#f8f9fa]/50 relative z-20">
              <span className="font-mono text-xs tracking-[0.4em] text-black/40 mb-8 block uppercase"> 
                Module {activeService.id} 
              </span>
              <h2 className="font-serif text-[clamp(40px,5vw,80px)] font-light mb-8 text-[#0a0a0a] leading-[0.95]">
                {activeService.title}
              </h2>
              <p className="font-sans text-black/60 text-lg leading-relaxed mb-auto max-w-md font-light">
                {activeService.desc}
                <br /><br />
                This module operates on dedicated physical infrastructure and executes via a tailored client architecture, guaranteeing high-performance metric conversions.
              </p>
              
              <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 mt-12 w-full">
                <a 
                  href="#contact" 
                  onClick={closeModal} 
                  className="px-10 py-5 bg-black text-white rounded-full font-mono text-xs tracking-widest hover:scale-105 transition-transform duration-500 ease-out inline-flex justify-center flex-shrink-0"
                >
                  START PROJECT →
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
