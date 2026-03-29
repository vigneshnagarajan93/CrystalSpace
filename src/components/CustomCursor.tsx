'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null)
  const innerText = useRef<HTMLSpanElement>(null)
  
  const [isHover, setIsHover] = useState(false)
  const [hoverText, setHoverText] = useState('')
  const [isDark, setIsDark] = useState(true) // assume dark background
  
  const mx = useRef(0), my = useRef(0)
  const cx = useRef(0), cy = useRef(0)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mx.current = e.clientX
      my.current = e.clientY

      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement
      if (el) {
        // Detect specific data-cursor attributes
        const cursorTarget = el.closest('[data-cursor]') as HTMLElement
        if (cursorTarget) {
          setIsHover(true)
          setHoverText(cursorTarget.getAttribute('data-cursor') || 'EXPLORE')
        } else if (el.closest('a') || el.closest('button')) {
          setIsHover(true)
          setHoverText('')
        } else {
          setIsHover(false)
          setHoverText('')
        }

        // Color inversion detection
        const bg = window.getComputedStyle(el).backgroundColor
        setIsDark(bg === 'rgb(2, 2, 2)' || bg === 'rgba(0, 0, 0, 0)' || el.closest('[data-dark]') !== null)
      }
    }

    const loop = () => {
      // Smooth dampening following
      cx.current += (mx.current - cx.current) * 0.15
      cy.current += (my.current - cy.current) * 0.15

      if (ring.current) {
        gsap.set(ring.current, { x: cx.current, y: cy.current })
      }
      requestAnimationFrame(loop)
    }

    document.addEventListener('mousemove', move)
    loop()

    return () => document.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      <div
        ref={ring}
        className="fixed top-0 left-0 pointer-events-none z-[99999] flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 rounded-full overflow-hidden isolate"
        style={{
          width: isHover ? (hoverText ? 100 : 60) : 16,
          height: isHover ? (hoverText ? 100 : 60) : 16,
          // Massive Awwwards invert mask effect
          backgroundColor: isDark ? 'white' : '#020202',
          mixBlendMode: 'difference',
          transition: 'width 0.4s cubic-bezier(0.16, 1, 0.3, 1), height 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <span 
          ref={innerText}
          className="font-mono text-[10px] tracking-[0.2em] font-bold text-black opacity-100"
          style={{
            transform: hoverText && isHover ? 'scale(1)' : 'scale(0)',
            opacity: hoverText && isHover ? 1 : 0,
            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          {hoverText}
        </span>
      </div>
    </>
  )
}
