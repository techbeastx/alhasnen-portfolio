"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Heading2, Heading3, BodyText } from "@/components/ui/Typography";

export default function WhyChooseMe() {
  const containerRef = useRef<HTMLElement>(null);

  const points = [
    { title: "LEGENDARY ENGINEERING", desc: "Maintainable, scalable, strictly adhering to industry standards. Pure shinobi code.", level: "S-CLASS" },
    { title: "LIGHTNING DELIVERY", desc: "Agile iterations ensuring your project goes live at subsonic speeds.", level: "RAIDEN-SPEED" },
    { title: "MAGICAL AESTHETICS", desc: "Striking manga-tech aesthetics featuring clean layouts and high-performance glass.", level: "ELITE" },
    { title: "MISSION FOCUSED", desc: "Constant communication, crystal clear transparency, and uniquely tailored solutions.", level: "SYNCED" }
  ];

  return (
    <section id="vision" ref={containerRef} className="py-40 px-6 max-w-7xl mx-auto bg-background relative z-10 overflow-hidden">
      {/* Decorative Background Scanline */}
      <div className="scanline" />
      
      {/* Ghost Background Text */}
      <div className="absolute top-0 right-0 opacity-[0.02] md:opacity-[0.03] select-none pointer-events-none">
        <span className="text-[20rem] md:text-[30rem] font-marker leading-none">強</span>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 lg:gap-32 items-center">
        <div className="space-y-8 relative order-2 md:order-1">
          {points.map((point, index) => (
            <div 
              key={index}
              className="p-10 rounded-[3rem] bg-[#0a0a0c] border border-white/5 hover:border-neon-purple/40 transition-all duration-500 group relative overflow-hidden shadow-2xl"
            >
              {/* Corner Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-purple/5 blur-3xl group-hover:bg-neon-purple/10 transition-all" />
              
              <div className="flex flex-col gap-6 relative z-10">
                <div className="flex justify-between items-center">
                   <div className="flex items-center gap-4">
                    <div className="w-4 h-4 rounded-full border-2 border-neon-blue bg-neon-blue/20 group-hover:scale-125 transition-transform" />
                    <Heading3 className="text-white !font-orbitron text-lg md:text-2xl tracking-widest">{point.title}</Heading3>
                  </div>
                  <span className="text-[10px] font-black text-neon-purple opacity-60 md:opacity-40 group-hover:opacity-100 transition-opacity ml-2">{point.level}</span>
                </div>

                <BodyText className="text-white/40 leading-relaxed font-bold group-hover:text-white/60 transition-colors">{point.desc}</BodyText>
                
                {/* Tech Status Bar */}
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: 0 }}
                     whileInView={{ width: "100%" }}
                     transition={{ duration: 1, delay: index * 0.2 }}
                     className="h-full bg-gradient-to-r from-neon-blue to-neon-purple" 
                   />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="relative order-1 md:order-2 md:pl-32 lg:pl-56 flex flex-col items-start gap-4">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#0a2024] border border-[#00f3ff]/30">
            <span className="text-[#00f3ff] font-bold text-[10px] tracking-[0.2em] uppercase italic">ADVANCED PROTOCOL</span>
          </div>

          <Heading2 className="text-white !font-marker text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[0.95] uppercase whitespace-pre-line">
            WHY CHOOSE{"\n"}MY BLADE.
          </Heading2>

          <p className="text-[#888] font-sans text-lg md:text-xl leading-relaxed max-w-sm font-medium">
            I construct high-converting digital artifacts, not just simple websites. 
            Blending premium minimalism with high-energy shinobi engineering.
          </p>
          
          <div className="flex gap-3 pt-4">
             <div className="w-16 h-1.5 bg-[#00f3ff] rounded-full shadow-[0_0_15px_rgba(0,243,255,0.5)]" />
             <div className="w-8 h-1.5 bg-white/10 rounded-full" />
             <div className="w-8 h-1.5 bg-white/10 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

