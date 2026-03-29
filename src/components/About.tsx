'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=150%',
          scrub: 1,
          pin: true,
        }
      })
      tl.to('.about-text', { opacity: 0, scale: 0.8, duration: 1 })
      tl.to('.about-mask', { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 4 }, '<')
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative w-full h-[120vh] bg-transparent text-[#0a0a0a]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute z-10 about-text text-center px-4">
          <p className="font-mono text-xs-label tracking-[0.5em] text-black/40 mb-6 uppercase">About Us</p>
          <h2 className="font-serif text-5xl md:text-7xl font-extralight tracking-tight">
            We build digital <br />
            <span className="italic text-black/60">experiences.</span>
          </h2>
        </div>
        <div 
          className="about-mask absolute inset-0 z-20 bg-white flex flex-col items-center justify-center shadow-2xl"
          style={{ clipPath: 'inset(40% 40% 40% 40% round 24px)' }}
        >
            <div className="absolute inset-0 z-0">
               <img 
                 src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2569&auto=format&fit=crop" 
                 alt="Corporate Architecture" 
                 className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-multiply filter contrast-125"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent" />
            </div>
            <div className="relative z-10 flex flex-col items-center max-w-4xl text-center p-10 md:p-16 bg-white/60 backdrop-blur-2xl rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.08)] border border-white/80 overflow-hidden m-4 md:m-0">
               <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-transparent pointer-events-none" />
               <p className="relative z-10 font-mono text-xs tracking-widest text-black/50 mb-10 uppercase border border-black/10 px-6 py-2 rounded-full bg-white/50">
                 Who We Are
               </p>
               <h3 className="relative z-10 font-serif text-5xl md:text-8xl lg:text-[100px] leading-[0.85] font-light tracking-tighter text-black mb-10 drop-shadow-sm">
                 Digital design <br />
                 <em className="text-black/40 italic">made simple.</em>
               </h3>
               <p className="relative z-10 font-sans text-lg md:text-xl text-black/80 max-w-2xl font-normal leading-relaxed">
                 Crystal Space is a digital agency focused on delivering high-quality websites, intuitive applications, and robust branding for businesses worldwide.
               </p>
            </div>
        </div>
      </div>
    </section>
  )
}
