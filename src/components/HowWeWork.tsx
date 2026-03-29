'use client'

import { useEffect, useRef, useState } from 'react'

const PHASES = [
  { id: '01', title: 'Planning & Strategy', desc: 'We start by understanding your goals, analyzing your market, and planning the foundation of your digital platform.' },
  { id: '02', title: 'Design & Prototyping', desc: 'We design clean, user-friendly interfaces that align with your brand and provide an excellent user experience.' },
  { id: '03', title: 'Development', desc: 'Our team builds secure, fast, and responsive websites and applications using modern web technologies.' },
  { id: '04', title: 'Testing & Launch', desc: 'We rigorously test the product across all devices before deploying it live to your users.' }
]

export default function HowWeWork() {
  const containerRef = useRef<HTMLElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const [sparkPos, setSparkPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const updateSpark = () => {
      if (!pathRef.current || !containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const scrollPos = window.innerHeight / 2 - rect.top
      const progress = Math.max(0, Math.min(1, scrollPos / rect.height))
      const pathLength = pathRef.current.getTotalLength()
      
      try {
        const point = pathRef.current.getPointAtLength(progress * pathLength)
        setSparkPos({ x: point.x, y: point.y })
      } catch (err) {
        // SVG math boundary fallback
      }
    }
    window.addEventListener('scroll', updateSpark)
    updateSpark()
    return () => window.removeEventListener('scroll', updateSpark)
  }, [])

  return (
    <section ref={containerRef} className="relative w-full bg-transparent text-[#0a0a0a] py-32 md:py-48 overflow-hidden">
      <div className="content-max px-4 max-w-[1200px] mx-auto w-full">
        <div className="mb-32 md:mb-48 border-l border-black/20 pl-8 md:pl-16">
          <p className="font-mono text-xs-label text-black/40 tracking-[0.3em] uppercase mb-4">Our Process</p>
          <h2 className="font-serif text-[clamp(50px,8vw,120px)] font-extralight tracking-tight leading-none mb-6">
            How we <em className="italic text-black/40">work.</em>
          </h2>
          <p className="font-sans text-base text-black/80 max-w-lg font-normal leading-relaxed bg-white/40 p-4 rounded-xl border border-white/50 drop-shadow-sm backdrop-blur-sm">
            A simple, four-step workflow to bring your digital product to life seamlessly.
          </p>
        </div>
        <div className="relative w-full">
          <div className="absolute top-10 left-[20%] w-[60%] h-full pointer-events-none opacity-30 md:opacity-60 hidden lg:block">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full stroke-black/20" strokeWidth="0.2" fill="none">
              <path ref={pathRef} d="M50,0 Q80,25 50,50 Q20,75 50,100" />
            </svg>
            <div 
              className="absolute top-0 left-0 w-3 h-3 bg-black rounded-full shadow-[0_0_20px_rgba(0,0,0,0.8)] -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${sparkPos.x}%`, top: `${sparkPos.y}%`, opacity: sparkPos.x === 0 && sparkPos.y === 0 ? 0 : 1, transition: 'opacity 0.2s ease-out' }}
            />
          </div>
          <div className="relative z-10 flex flex-col gap-24 md:gap-40 lg:gap-64">
            {PHASES.map((phase, i) => {
              const isEven = i % 2 === 0
              return (
                <div key={phase.id} className={`step-item flex flex-col ${isEven ? 'lg:items-start text-left' : 'lg:items-end text-left lg:text-right'}`}>
                  <div className="max-w-[450px] bg-white/70 backdrop-blur-xl p-8 lg:p-12 rounded-[2rem] border border-white/80 shadow-[0_20px_60px_rgba(0,0,0,0.05)] relative z-10 transition-transform duration-500 hover:-translate-y-2">
                    <span className="font-mono text-sm tracking-[0.3em] text-black/50 mb-6 block font-semibold">STEP // {phase.id}</span>
                    <h3 className="font-serif text-4xl lg:text-6xl font-normal mb-6 text-black drop-shadow-sm">{phase.title}</h3>
                    <p className="font-sans text-base text-black/80 font-normal leading-relaxed">{phase.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
