'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/store/store'

export default function Preloader() {
  const [progress, setProgress] = useState(0)
  const { preloaderDone, setPreloaderDone } = useStore()

  useEffect(() => {
    if (preloaderDone) return

    let current = 0
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 15) + 5
      if (current >= 100) {
        current = 100
        setProgress(100)
        clearInterval(interval)
        setTimeout(() => setPreloaderDone(true), 600)
      } else {
        setProgress(current)
      }
    }, 150)

    return () => clearInterval(interval)
  }, [preloaderDone, setPreloaderDone])

  return (
    <AnimatePresence>
      {!preloaderDone && (
        <motion.div 
          className="fixed inset-0 z-[99999]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] } }}
        >
          {/* Pristine Light Mode massive wipe */}
          <motion.div 
            className="w-full h-full bg-[#f8f9fa] origin-bottom flex flex-col items-center justify-center relative border-b border-black/10"
            initial={{ scaleY: 1 }}
            exit={{ scaleY: 0, transition: { duration: 1.2, ease: [0.83, 0, 0.17, 1] } }}
          >
            <div className="absolute inset-x-0 bottom-12 flex justify-between px-12 text-black/30 font-mono text-xs uppercase opacity-0 animate-pulse">
              <span>System Boot</span>
              <span>Loading Architectures</span>
            </div>

            <div className="overflow-hidden mb-6">
               <motion.p 
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1, transition: { delay: 0.2 } }}
                 className="font-mono text-xs tracking-[0.5em] text-black/50 uppercase"
               >
                 Crystal Space
               </motion.p>
            </div>
            
            <h1 className="font-serif text-6xl md:text-9xl font-extralight tracking-tighter text-[#0a0a0a] z-10 drop-shadow-xl">
              {progress}<span className="text-black/30 text-4xl">%</span>
            </h1>

            {/* Tracking progress bar behind text */}
            <div className="absolute bottom-0 left-0 w-full h-[4px] bg-black/5 overflow-hidden">
               <motion.div 
                 className="h-full bg-black/40"
                 initial={{ width: '0%' }}
                 animate={{ width: `${progress}%` }}
                 transition={{ ease: "linear" }}
               />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
