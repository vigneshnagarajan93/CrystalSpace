'use client'

import { useRef } from 'react'

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-transparent">
       <div className="relative z-10 flex flex-col items-center justify-center pointer-events-none px-4 text-center">
         <p className="hero-sub font-mono text-xs-label text-black/40 tracking-[0.4em] uppercase mb-8">
           We build digital products
         </p>
         
         <div className="overflow-hidden">
            <h1 className="hero-line font-serif text-[clamp(60px,14vw,200px)] leading-[0.85] font-extralight tracking-tight text-[#0a0a0a] mb-2 drop-shadow-2xl">
              Crystal
            </h1>
         </div>
         <div className="overflow-hidden">
            <h1 className="hero-line font-serif text-[clamp(60px,14vw,200px)] leading-[0.85] font-extralight tracking-tight text-[#0a0a0a] italic pl-12 md:pl-32 drop-shadow-2xl">
              Space.
            </h1>
         </div>
         
         <p className="hero-sub font-sans text-sm md:text-base text-black/50 mt-16 max-w-md tracking-wide leading-relaxed">
           Professional web design and software engineering for businesses worldwide.
         </p>
       </div>
    </section>
  )
}
