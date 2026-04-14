"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heading1, Heading2, Heading3, BodyText } from "@/components/ui/Typography";
import Button from "@/components/ui/Button";
import TerminalOverlay from "@/components/ui/TerminalOverlay";
import { 
  Home, 
  Search, 
  Terminal, 
  User, 
  Zap, 
  ShieldCheck, 
  ChevronRight,
  MonitorPlay,
  Activity
} from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section ref={containerRef} className="relative min-h-[110dvh] w-full flex items-center justify-center p-4 md:p-8 lg:p-12 bg-[#050507] overflow-hidden">
      
      {/* 1. Cinematic Background Layer */}
      <div className="absolute inset-0 z-0">
        <div className={`absolute top-1/4 -left-40 w-[800px] h-[800px] blur-[200px] rounded-full animate-pulse transition-all duration-1000 ${isConnected ? 'bg-green-500/20' : 'bg-neon-blue/10'}`} />
        <div className="absolute bottom-1/4 -right-40 w-[800px] h-[800px] bg-neon-purple/10 blur-[200px] rounded-full" />
      </div>

      {/* 2. Main Bento-Styled Cinematic Frame */}
      <div className="relative w-full max-w-[1800px] h-[92vh] md:h-[88vh] bg-black/40 rounded-[3rem] md:rounded-[5rem] border border-white/5 overflow-hidden shadow-[0_0_120px_rgba(0,0,0,1)] flex">
        
        {/* Left Professional Sidebar */}
        <aside className="hidden md:flex flex-col items-center justify-center gap-8 px-6 border-r border-white/5 bg-white/[0.02] backdrop-blur-xl z-50">
           <motion.div 
             whileHover={{ scale: 1.1 }}
             whileTap={{ scale: 0.9 }}
             onClick={() => scrollToSection("top")}
             className="w-12 h-12 rounded-2xl bg-neon-blue/20 flex items-center justify-center text-neon-blue border border-neon-blue/30 shadow-[0_0_20px_rgba(0,243,255,0.2)] cursor-pointer"
           >
             <Home size={22} />
           </motion.div>
           
           {[
             { Icon: Search, id: "portfolio" },
             { Icon: Terminal, action: () => setIsTerminalOpen(true) },
             { Icon: User, id: "stories" }
           ].map((item, i) => (
             <motion.div 
               key={i} 
               whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.05)" }}
               whileTap={{ scale: 0.9 }}
               onClick={() => item.id ? scrollToSection(item.id) : item.action?.()}
               className="w-12 h-12 rounded-2xl bg-white/[0.03] flex items-center justify-center text-white/30 hover:text-white transition-colors cursor-pointer border border-transparent hover:border-white/10"
             >
               <item.Icon size={22} />
             </motion.div>
           ))}
        </aside>

        {/* Dynamic Content Space */}
        <div className="relative flex-1 p-8 md:p-16 flex flex-col justify-between z-20">
          
          {/* Top Navigation Row */}
          <div className="flex justify-between items-start">
             <motion.div 
               initial={{ opacity: 0, y: -20 }}
               animate={{ opacity: 1, y: 0 }}
               className="flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-white/10 px-6 py-2.5 rounded-2xl"
             >
               <span className={`w-2 h-2 rounded-full animate-pulse ${isConnected ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-neon-blue shadow-[0_0_10px_#00f3ff]'}`} />
               <span className="font-syncopate text-[10px] font-bold text-white tracking-widest uppercase transition-all duration-500">
                 {isConnected ? 'SYSTEM_STABLE // CONNECTED' : 'SYS_ACTIVE // v1.0.4'}
               </span>
             </motion.div>

             <div className="flex gap-4">
                <Button 
                  variant="secondary" 
                  onClick={() => setIsConnected(!isConnected)}
                  className={`border-white/10 text-white !rounded-2xl px-8 py-4 backdrop-blur-xl transition-all font-syncopate text-[10px] tracking-widest uppercase ${isConnected ? 'bg-green-500/20 border-green-500/50' : 'bg-white/5 hover:bg-white/10'}`}
                >
                  {isConnected ? 'Node Sync established' : 'Connect Node'}
                </Button>
                <motion.div 
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-black shadow-2xl transition-all duration-500 ${isConnected ? 'bg-green-500 shadow-green-500/40' : 'bg-neon-blue shadow-neon-blue/40'}`}
                >
                   {isConnected ? <Activity size={20} /> : <MonitorPlay size={20} />}
                </motion.div>
             </div>
          </div>

          {/* Central Character Visual */}
          <div className="absolute inset-0 z-10 pointer-events-none flex items-end justify-end">
             <motion.div
               initial={{ opacity: 0, x: 100 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 1.5, ease: "easeOut" }}
               className="relative h-full w-full md:w-3/4 flex items-end justify-end pr-0 md:pr-12"
             >
                <div className="relative h-full aspect-square flex items-end justify-end pointer-events-none">
                  <img 
                    src="/character.png" 
                    alt="Al Hasnen Personal Character" 
                    className={`h-[105%] w-full object-contain object-bottom drop-shadow-[0_0_80px_rgba(0,0,0,1)] mix-blend-screen transition-all duration-1000 ${isConnected ? 'opacity-100 brightness-110' : 'opacity-90'}`}
                  />
                  
                  {/* Eye Blinking Overlays (Synthetically positioned based on aspect ratio) */}
                  <div className="absolute top-[28.8%] left-[45.2%] w-[12.4%] h-[4%] flex justify-between px-[5%] z-[200]">
                    {[0, 1].map((eye) => (
                      <motion.div
                        key={eye}
                        animate={{ 
                          scaleY: [0, 1, 0],
                          opacity: [0, 0.95, 0],
                        }}
                        transition={{
                          duration: 0.18,
                          repeat: Infinity,
                          repeatDelay: Math.random() * 7 + 4,
                          times: [0, 0.5, 1],
                          ease: "easeInOut"
                        }}
                        style={{ originY: 0 }}
                        className="w-[20%] h-full bg-[#FFD1BF] rounded-full blur-[1px] shadow-[0_0_12px_rgba(255,209,191,0.5)]"
                      />
                    ))}
                  </div>
                </div>

                <div className="absolute bottom-20 right-8 origin-bottom-right -rotate-90">
                  <span className="font-syncopate text-[8px] md:text-[10px] text-white/20 uppercase tracking-[1em] whitespace-nowrap">LEGENDARY ENGINEER // SHINOBI SPIRIT</span>
                </div>
             </motion.div>
          </div>

          {/* Bottom Grid Layout */}
          <div className="relative z-30 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-end">
             
             {/* Large Branding Widget */}
             <motion.div 
               initial={{ opacity: 0, x: -50 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.4 }}
               className="lg:col-span-2 space-y-6"
             >
                <div className="bg-white/5 border border-white/10 p-6 md:p-14 rounded-[2rem] md:rounded-[3.5rem] backdrop-blur-3xl shadow-2xl overflow-hidden relative group">
                  <motion.div 
                    animate={isConnected ? { background: "radial-gradient(circle, rgba(34,197,94,0.15) 0%, transparent 70%)" } : {}}
                    className="absolute top-0 right-0 w-64 h-64 blur-3xl rounded-full -z-10" 
                  />
                  
                  <Heading1 className="inline-block leading-none text-white !text-5xl md:!text-7xl lg:!text-9xl mb-6 font-teko uppercase">
                    AL <span className={`transition-colors duration-700 ${isConnected ? 'text-green-500 drop-shadow-[0_0_20px_rgba(34,197,94,0.5)]' : 'text-neon-blue drop-shadow-[0_0_20px_rgba(0,243,255,0.5)]'}`}>HASNEN</span>
                  </Heading1>
                  
                  <div className="flex items-center gap-6 mb-8 group-hover:translate-x-2 transition-transform">
                    <div className={`h-[2px] w-12 transition-colors ${isConnected ? 'bg-green-500' : 'bg-neon-blue'}`} />
                    <BodyText className="text-white/40 font-syncopate tracking-[0.4em] uppercase text-[9px] font-black">Elite Fullstack Architect</BodyText>
                  </div>

                  <p className="text-white/30 max-w-lg mb-10 font-sans text-lg md:text-xl leading-relaxed">
                    Synthesizing premium minimalism with high-energy digital arts to construct the future of web transcendence.
                  </p>

                  <div className="flex flex-wrap gap-5">
                    <Button 
                      variant="primary" 
                      onClick={() => scrollToSection("portfolio")}
                      className={`font-black uppercase tracking-widest rounded-2xl border-none px-12 py-6 text-[10px] flex items-center gap-3 transition-all duration-500 ${isConnected ? 'bg-green-500 text-black hover:shadow-[0_0_40px_rgba(34,197,94,0.6)]' : 'bg-neon-blue text-black hover:shadow-[0_0_40px_rgba(0,243,255,0.6)]'}`}
                    >
                      {isConnected ? 'Begin Session' : 'Start Adventure'} <ChevronRight size={14} />
                    </Button>
                    <motion.div 
                      whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
                      whileTap={{ scale: 0.9 }}
                      className="hidden sm:flex px-6 py-6 border border-white/10 rounded-2xl items-center justify-center text-white/40 hover:text-white cursor-pointer transition-all"
                    >
                      <Zap size={18} />
                    </motion.div>
                  </div>
                </div>
             </motion.div>

             {/* Functional Info Widgets */}
             <div className="flex flex-col gap-6">
                <motion.div 
                  whileHover={{ y: -5, borderColor: "rgba(176,38,255,0.4)" }}
                  onClick={() => scrollToSection("services")}
                  className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] backdrop-blur-xl space-y-4 transition-all cursor-pointer group"
                >
                   <div className="flex justify-between items-center text-neon-purple">
                     <span className="font-syncopate text-[9px] font-black uppercase">Project Zero</span>
                     <ShieldCheck size={16} />
                   </div>
                   <Heading3 className="!text-3xl text-white font-teko uppercase">Shadow<br/>Genesis</Heading3>
                   <div className="flex items-center justify-between text-[10px] text-white/30 font-bold uppercase tracking-widest pt-2">
                     <span>Deployment</span>
                     <span className="text-green-500 group-hover:animate-pulse">Live</span>
                   </div>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -5, borderColor: "rgba(0,243,255,0.4)" }}
                  onClick={() => scrollToSection("vision")}
                  className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] backdrop-blur-xl flex items-center justify-between transition-all cursor-pointer group"
                >
                   <div className="space-y-1">
                     <span className="font-syncopate text-[9px] font-black text-white/30 uppercase">Skill Class</span>
                     <div className="text-5xl font-teko text-white drop-shadow-[0_0_15px_rgba(0,243,255,0.3)] group-hover:text-neon-blue transition-colors">S+</div>
                   </div>
                   <div className="flex gap-1.5 h-12 items-end">
                      {[1, 2, 3, 4].map((v) => (
                        <motion.div 
                          key={v}
                          animate={{ height: [`${20*v}%`, `${100-10*v}%`, `${20*v}%`] }}
                          transition={{ repeat: Infinity, duration: 1.5, delay: v*0.1 }}
                          className={`w-2 rounded-full ${v < 4 ? 'bg-neon-blue' : 'bg-white/10'}`} 
                        />
                      ))}
                   </div>
                </motion.div>
             </div>

          </div>
        </div>
      </div>

      <TerminalOverlay isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />

      {/* Cinematic section transition fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#050507] to-transparent z-40 pointer-events-none" />
    </section>
  );
}
