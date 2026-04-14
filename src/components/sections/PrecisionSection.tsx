"use client";

import { motion } from "framer-motion";
import { Heading1, BodyText } from "@/components/ui/Typography";

export default function PrecisionSection() {
  return (
    <section className="relative min-h-[110vh] w-full bg-[#050507] flex items-center justify-center overflow-hidden py-32 px-6 md:px-12 lg:px-24">
      {/* Background Cinematic Atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-neon-blue/10 blur-[180px] rounded-full" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[700px] h-[700px] bg-yellow-400/5 blur-[200px] rounded-full animate-pulse" />
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] pointer-events-none" />
      </div>

      <div className="relative max-w-7xl w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Left Typography Column (Matching Screenshot: Text on LEFT) */}
        <motion.div 
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="lg:w-2/5 space-y-8 relative z-20 text-left"
        >
          <div className="space-y-3">
            <h2 className="font-playfair text-white leading-[1.1] tracking-tight">
              <span className="text-4xl md:text-6xl lg:text-7xl block mb-1 opacity-95">The Art of</span>
              <span className="text-6xl md:text-8xl lg:text-9xl block font-light italic">Precision</span>
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-white/20 to-transparent rounded-full mt-4" />
          </div>

          <p className="font-teko text-white/50 text-xl md:text-2xl uppercase tracking-[0.2em] leading-tight max-w-xs">
            A blade is not just a weapon — <br />
            it is discipline, speed, and control.
          </p>

          <div className="space-y-4 max-w-sm">
            <BodyText className="text-white/30 leading-relaxed text-base italic border-l border-white/5 pl-5">
              Crafted with balance and purpose, the katana represents perfection in motion. 
              Every curve is intentional. Every movement is calculated.
            </BodyText>
            <BodyText className="text-white/60 font-medium text-base lg:text-lg tracking-wide">
              Just like great design — clean, sharp, and built to perform.
            </BodyText>
          </div>

          <div className="flex flex-wrap gap-5 pt-4">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255,255,255,0.2)" }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-white text-black font-black rounded-full text-[10px] uppercase tracking-[0.3em] transition-all"
            >
              View Work
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border border-white/20 text-white font-black rounded-full text-[10px] uppercase tracking-[0.3em] transition-all"
            >
              Hire Me
            </motion.button>
          </div>
        </motion.div>

        {/* Right Visual Space (Matching Screenshot: Katana on RIGHT) */}
        <div className="relative w-full lg:w-3/5 h-[700px] lg:h-[900px] flex items-center justify-center lg:justify-end overflow-visible">
          
          {/* Main Katana Container with exact Specs */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: 180 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 198 }}
            viewport={{ once: true }}
            animate={{ 
              y: [0, -15, 0],
            }}
            transition={{
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
              default: { duration: 2, ease: "easeOut" }
            }}
            style={{
              width: '1600px', // Scaling up further to 1600px as requested
              maxWidth: '240vw',
              position: 'relative',
              right: '-45%', // Adjusted for extreme size to push further right
              transformOrigin: 'center center'
            }}
            className="z-10 pointer-events-none"
          >
            {/* Subtle glow layer behind the blade */}
            <div className="absolute inset-0 bg-neon-blue/5 blur-[100px] rounded-full scale-75 -z-10" />
            
            <img 
              src="/katana-zenitsu-v2.png" 
              alt="Cinematic Katana Visual" 
              className="w-full h-auto object-contain drop-shadow-[0_0_80px_rgba(255,230,150,0.2)]"
            />
          </motion.div>

        </div>
      </div>
      
      {/* Decorative Branding Text Background */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 opacity-[0.012] font-teko text-[35vw] font-black uppercase pointer-events-none select-none -z-0">
        PRECISION
      </div>
    </section>
  );
}
