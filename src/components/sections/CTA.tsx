"use client";

import { Heading2, BodyText } from "@/components/ui/Typography";
import Button from "@/components/ui/Button";

export default function CTA() {
  return (
    <section className="py-32 px-6 relative overflow-hidden z-10">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-blue/10 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-neon-purple/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto rounded-[5rem] bg-[#0a0a0c] border border-white/5 p-16 md:p-24 text-center relative shadow-3xl overflow-hidden group">
        {/* Animated Accent Line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-blue to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-2000 ease-in-out" />
        
        <div className="relative z-10 space-y-10">
          <span className="inline-block px-6 py-2 rounded-xl bg-neon-blue/20 text-neon-blue font-black text-xs tracking-widest uppercase border border-neon-blue/30 scale-110">Initialization Sequence</span>
          <Heading2 className="text-white !font-marker text-6xl md:text-[8rem] leading-[0.8] drop-shadow-[0_0_30px_rgba(176,38,255,0.4)]">
            READY TO<br />TRANSCEND?
          </Heading2>
          <BodyText className="text-white/40 max-w-2xl mx-auto text-xl md:text-2xl font-bold tracking-tight">
            I don&apos;t just build websites; I construct digital artifacts that command respect. 
            Let&apos;s build something legendary together.
          </BodyText>
          
          <div className="pt-8 flex flex-col md:flex-row items-center justify-center gap-6">
             <a href="https://www.fiverr.com/al_hasnen" target="_blank" rel="noopener noreferrer">
               <Button variant="primary" className="bg-neon-blue text-black font-black uppercase tracking-widest px-16 py-6 text-lg rounded-2xl hover:scale-105 transition-all shadow-2xl skew-x-[-10deg]">
                 Hire Now
               </Button>
             </a>
             <a href="https://www.instagram.com/alhasnen12/" target="_blank" rel="noopener noreferrer">
               <Button variant="outline" className="border-white/10 text-white hover:border-neon-purple hover:text-neon-purple font-black uppercase tracking-widest px-16 py-6 text-lg rounded-2xl skew-x-[-10deg]">
                 Get in Touch
               </Button>
             </a>
          </div>
        </div>
        
        {/* Stylized background character or sword silhouette could go here */}
        <div className="absolute -bottom-20 -right-20 opacity-5 grayscale select-none pointer-events-none">
           <span className="text-[20rem] font-marker">⚔</span>
        </div>
      </div>
    </section>
  );
}
