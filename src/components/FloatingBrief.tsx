'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function FloatingBrief() {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.brief-item').forEach((item: any) => {
        gsap.fromTo(item, 
          { y: 100, opacity: 0, rotateX: -10 },
          { y: 0, opacity: 1, rotateX: 0, duration: 1.5, ease: "expo.out", scrollTrigger: { trigger: item, start: "top 80%", toggleActions: "play reverse play reverse" } }
        )
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="w-full bg-transparent text-[#0a0a0a] py-32 md:py-48 flex flex-col items-center border-y border-black/5">
      <div className="content-max px-4 w-full">
        <div className="brief-item flex justify-start mb-40 md:mb-64">
           <h2 className="font-serif text-[clamp(40px,6vw,90px)] font-extralight leading-[1.1] tracking-tight max-w-[800px]">
             Most digital products are <em className="italic text-black/40">invisible.</em> <br />
             They exist purely as utility.
           </h2>
        </div>
        <div className="brief-item flex justify-end">
           <h2 className="font-serif text-[clamp(40px,6vw,90px)] font-extralight leading-[1.1] tracking-tight max-w-[800px] text-right">
             We build structural landmarks. <br />
             Highly converting, <em className="italic text-black/40">visually absolute.</em>
           </h2>
        </div>
      </div>
    </section>
  )
}
