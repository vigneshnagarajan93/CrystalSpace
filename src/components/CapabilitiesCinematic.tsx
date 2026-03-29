'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useStore } from '@/store/store'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  { id: '01', title: 'Web Design', desc: 'We design and build clean, modern, and responsive commercial websites tailored to your business goals.', img: '/images/cap_web_design.png' },
  { id: '02', title: 'Email Hosting', desc: 'We provide secure, reliable business email hosting with high deliverability and custom domain support.', img: '/images/cap_email_hosting.png' },
  { id: '03', title: 'Logo Design', desc: 'We create simple, memorable, and highly professional logos that represent your brand identity.', img: '/images/cap_logo_design.png' },
  { id: '04', title: 'Brochure Design', desc: 'We design high-quality physical and digital brochures to effectively showcase your products and services.', img: '/images/cap_brochure.png' },
  { id: '05', title: 'Custom Applications', desc: 'We develop custom internal software, including billing systems, inventory management, and specialized platforms.', img: '/images/cap_custom_apps.png' },
  { id: '06', title: 'Mobile App Dev', desc: 'We build fast, user-friendly native iOS and Android applications for your digital services.', img: '/images/cap_mobile_dev.png' },
  { id: '07', title: 'SEO Optimization', desc: 'We optimize your website ranking on Google so customers can easily find your business organically.', img: '/images/cap_seo.png' },
  { id: '08', title: 'Global Liaising', desc: 'We facilitate communication with international clients, bridging cultural and language gaps effectively.', img: '/images/cap_global.png' },
  { id: '09', title: 'Maps Integrations', desc: 'We integrate Google Maps and location-based automated replies to help local customers find you immediately.', img: '/images/cap_maps.png' },
  { id: '10', title: 'WhatsApp Bots', desc: 'We set up automated conversational WhatsApp bots to handle customer inquiries and streamline sales 24/7.', img: '/images/cap_whatsapp.png' },
  { id: '11', title: 'Shopping Portals', desc: 'We build complete e-commerce stores with secure payment gateways and easy-to-manage product inventories.', img: '/images/cap_ecommerce.png' },
]

export default function CapabilitiesCinematic() {
  const containerRef = useRef<HTMLDivElement>(null)
  const openModal = useStore((s) => s.openModal)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const images = gsap.utils.toArray('.cap-image') as HTMLElement[]
      const imageWraps = gsap.utils.toArray('.cap-image-wrap') as HTMLElement[]
      const texts = gsap.utils.toArray('.cap-text') as HTMLElement[]
      
      imageWraps.forEach((wrap) => {
        gsap.fromTo(wrap,
          { clipPath: 'inset(100% 0 0 0)' },
          { 
            clipPath: 'inset(0% 0 0 0)',
            duration: 1.5,
            ease: "expo.out",
            scrollTrigger: { trigger: wrap, start: "top 80%" }
          }
        )
      })

      images.forEach((img) => {
        gsap.to(img, {
          yPercent: 30, // Parallax depth
          ease: "none",
          scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true }
        })
      })

      texts.forEach((text) => {
        gsap.fromTo(text, 
          { opacity: 0, x: -50, skewX: -10 },
          { opacity: 1, x: 0, skewX: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: text, start: "top 85%", toggleActions: "play reverse play reverse" } }
        )
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative w-full bg-[#020202] text-[#EAEBE6] py-32 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="mb-40 pl-4 lg:pl-16">
          <h2 className="font-serif text-[clamp(50px,10vw,140px)] font-extralight tracking-tight leading-[0.9] cap-text">
            Cinematic <br /> <em className="italic text-white/40">Grid.</em>
          </h2>
        </div>

        <div className="flex flex-col gap-32 lg:gap-48 w-full relative z-10">
          {SERVICES.map((service, index) => {
            const isEven = index % 2 === 0;

            return (
              <div key={service.id} className={`flex flex-col lg:flex-row items-center justify-between w-full ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                <div 
                  className="w-full lg:w-[55%] h-[60vh] lg:h-[80vh] relative overflow-hidden rounded-[2rem] bg-[#050508] border border-white/5 order-2 lg:order-none mt-12 lg:mt-0 cap-image-wrap"
                  data-cursor="EXPAND"
                >
                  <div className="absolute inset-[-15%] cap-image">
                    <Image src={service.img} alt={service.title} fill className="object-contain object-center scale-[0.85] lg:scale-100 mix-blend-screen opacity-90 drop-shadow-2xl filter contrast-125" />
                  </div>
                </div>

                <div className={`w-full lg:w-[35%] flex flex-col cap-text order-1 lg:order-none ${isEven ? 'items-start text-left' : 'items-start lg:items-end text-left lg:text-right'}`}>
                  <span className="font-mono text-xs tracking-[0.3em] text-white/30 mb-8 block"> {service.id} // CORE </span>
                  <h3 className="font-serif text-5xl lg:text-7xl font-light mb-8 max-w-[400px]"> {service.title} </h3>
                  <p className="font-sans text-base lg:text-lg text-white/60 font-light leading-relaxed max-w-sm"> {service.desc} </p>
                  
                  <button 
                    onClick={() => openModal(service)}
                    className="mt-12 px-8 py-4 border border-white/20 rounded-full text-xs font-mono tracking-widest text-white/80 hover:bg-white hover:text-black transition-colors duration-fast uppercase"
                  >
                    EXPLORE MODULE
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
