'use client'

export default function Contact() {
  return (
    <section id="contact" className="relative w-full bg-transparent text-[#0a0a0a] py-32 border-t border-black/5">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 flex flex-col lg:flex-row gap-24">
        
        {/* Contact Left Body */}
        <div className="w-full lg:w-1/2 flex flex-col bg-white/60 backdrop-blur-xl p-10 lg:p-16 rounded-[2rem] border border-white/80 shadow-[0_20px_60px_rgba(0,0,0,0.05)] relative z-10">
          <p className="font-mono text-xs tracking-widest text-black/40 mb-8 uppercase">Get in touch</p>
          <h2 className="font-serif text-[clamp(60px,8vw,120px)] font-extralight leading-[0.9] tracking-tight mb-8">
            Contact <br /><em className="italic text-black/40">Us.</em>
          </h2>
          <p className="font-sans text-lg text-black/80 font-normal leading-relaxed max-w-sm mb-16">
            Ready to start your next project? Reach out to our team today to discuss your vision.
          </p>

          <div className="flex flex-col gap-8 mt-auto">
            <div className="flex flex-col gap-2">
               <span className="font-mono text-xs uppercase text-black/40">Direct Line</span>
               <a href="mailto:hello@crystalspace.agency" className="font-sans text-xl hover:text-black/60 transition-colors">
                 hello@crystalspace.agency
               </a>
            </div>
            <div className="flex flex-col gap-2">
               <span className="font-mono text-xs uppercase text-black/40">Location</span>
               <p className="font-sans text-xl">Global Distributed Architecture</p>
            </div>
          </div>
        </div>

        {/* Contact Right Form */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center relative z-10 bg-white/60 p-10 lg:p-16 rounded-[2rem] border border-white/60 drop-shadow-xl backdrop-blur-xl">
           <form className="flex flex-col gap-12 w-full w-full" onSubmit={(e) => {e.preventDefault(); alert("Message sent successfully.");}}>
             <div className="relative group">
                <input type="text" required className="w-full bg-transparent border-b border-black/20 py-4 text-xl font-normal outline-none transition-colors group-hover:border-black/40 focus:border-black peer" placeholder=" " />
                <label className="absolute left-0 top-4 font-mono text-xs uppercase text-black/50 transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-valid:-top-4 peer-valid:text-[10px] pointer-events-none">Your Name</label>
             </div>
             
             <div className="relative group">
                <input type="email" required className="w-full bg-transparent border-b border-black/20 py-4 text-xl font-normal outline-none transition-colors group-hover:border-black/40 focus:border-black peer" placeholder=" " />
                <label className="absolute left-0 top-4 font-mono text-xs uppercase text-black/50 transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-valid:-top-4 peer-valid:text-[10px] pointer-events-none">Email Address</label>
             </div>

             <div className="relative group">
                <textarea required rows={4} className="w-full bg-transparent border-b border-black/20 py-4 text-xl font-normal outline-none transition-colors group-hover:border-black/40 focus:border-black peer resize-none" placeholder=" " />
                <label className="absolute left-0 top-4 font-mono text-xs uppercase text-black/50 transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-valid:-top-4 peer-valid:text-[10px] pointer-events-none">Project Details</label>
             </div>

             <button type="submit" className="self-start mt-8 px-12 py-5 bg-black text-white rounded-full font-mono text-xs tracking-widest hover:scale-105 transition-transform shadow-xl">
               SEND MESSAGE
             </button>
           </form>
        </div>

      </div>
    </section>
  )
}
