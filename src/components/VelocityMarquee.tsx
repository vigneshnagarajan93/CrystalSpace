'use client'

import { useRef } from 'react'
import { motion, useScroll, useVelocity, useTransform, useSpring, useAnimationFrame, useMotionValue } from 'framer-motion'

const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min
}

export default function VelocityMarquee({ text }: { text: string }) {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 6], { clamp: false })
  const x = useTransform(baseX, (v) => `${wrap(-10, -50, v)}%`)
  const directionFactor = useRef<number>(1)

  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * -5 * (delta / 1000)
    if (velocityFactor.get() < 0) { directionFactor.current = -1 }
    else if (velocityFactor.get() > 0) { directionFactor.current = 1 }
    moveBy += directionFactor.current * moveBy * velocityFactor.get()
    baseX.set(baseX.get() + moveBy)
  })

  return (
    <div className="relative w-full overflow-hidden bg-[#ffffff] flex items-center py-16 lg:py-24 border-y border-white/5" data-cursor="DRAG">
      <motion.div className="flex w-[800vw] text-[#020202] whitespace-nowrap" style={{ x }}>
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="block mr-16 text-[clamp(60px,10vw,150px)] font-serif uppercase leading-none tracking-tight">
            {text} <span className="text-[#020202]/30 font-sans mx-12"> / </span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
