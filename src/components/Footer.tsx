'use client'

import { SERVICES } from '@/store/store'

export default function Footer() {
  const col1 = SERVICES.slice(0, 6)
  const col2 = SERVICES.slice(6)

  return (
    <footer data-dark className="relative w-full z-20 bg-[#050508] border-t border-black/10 flex flex-col justify-end pt-32 pb-24 px-4 md:px-6 lg:px-10">
      <div className="content-max grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Col 1: Wordmark */}
        <div>
          <p className="font-serif text-white text-lg tracking-wide mb-2">
            <span className="font-normal">CRYSTAL</span>{' '}
            <span className="font-semibold">SPACE</span>
          </p>
          <p className="font-serif text-white/40 text-sm italic">
            Where Ideas Find Their Shape.
          </p>
        </div>

        {/* Col 2: Services 01-06 */}
        <div className="flex flex-col gap-2">
          {col1.map((s) => (
            <a key={s.id} href="#services" className="font-sans text-[13px] text-white/40 hover:text-white transition-colors duration-instant">
              {s.name}
            </a>
          ))}
        </div>

        {/* Col 3: Services 07-11 + pages */}
        <div className="flex flex-col gap-2">
          {col2.map((s) => (
            <a key={s.id} href="#services" className="font-sans text-[13px] text-white/40 hover:text-white transition-colors duration-instant">
              {s.name}
            </a>
          ))}
          <span className="h-2" />
          <a href="#" className="font-sans text-[13px] text-white/40 hover:text-white transition-colors duration-instant">About</a>
          <a href="#" className="font-sans text-[13px] text-white/40 hover:text-white transition-colors duration-instant">Work</a>
        </div>

        {/* Col 4: Contact */}
        <div className="flex flex-col gap-2">
          <a href="mailto:YOUR_EMAIL" className="font-mono text-[13px] text-white/40 hover:text-white transition-colors duration-instant">
            [YOUR_EMAIL]
          </a>
          <a href="https://wa.me/YOUR_WHATSAPP" className="font-mono text-[13px] text-white/40 hover:text-white transition-colors duration-instant">
            [YOUR_WHATSAPP]
          </a>
          <p className="font-sans text-[12px] text-white/25 mt-2">Available Mon–Sat</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="content-max flex flex-col sm:flex-row justify-between mt-12 pt-6 border-t border-white/[0.06]">
        <p className="font-mono text-[11px] text-white/25 tracking-wide">
          © 2025 Crystal Space.
        </p>
        <p className="font-mono text-[11px] text-white/25 tracking-wide">
          Designed & Built by Crystal Space.
        </p>
      </div>
    </footer>
  )
}
