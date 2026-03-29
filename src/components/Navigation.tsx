'use client'

import { useEffect, useRef, useState } from 'react'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 80)
      setHidden(y > lastY.current && y > 200)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[999] h-16 flex items-center justify-between px-6 lg:px-10 transition-all duration-base"
      style={{
        transform: hidden ? 'translateY(-64px)' : 'translateY(0)',
        background: scrolled ? 'rgba(255,255,255,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
      }}
    >
      {/* Wordmark */}
      <a href="/" className="font-serif text-[16px] text-text-primary tracking-wide select-none">
        <span className="font-normal">CRYSTAL</span>{' '}
        <span className="font-semibold">SPACE</span>
      </a>

      {/* Center nav links — desktop */}
      <div className="hidden md:flex items-center gap-8">
        {['Work', 'Services', 'About', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="font-sans text-[13px] tracking-[0.08em] text-text-secondary hover:text-text-primary transition-colors duration-instant"
          >
            {item}
          </a>
        ))}
      </div>

      {/* CTA */}
      <a
        href="#contact"
        className="px-5 py-2 border border-[var(--border-default)] rounded-full font-sans text-[13px] tracking-[0.04em] text-text-primary hover:bg-off-black hover:text-white hover:border-off-black transition-all duration-fast"
      >
        Start a Project
      </a>
    </nav>
  )
}
