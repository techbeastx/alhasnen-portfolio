"use client";

import { motion } from "framer-motion";
import { Heading3, BodyText, Heading2 } from "@/components/ui/Typography";
import { MonitorPlay, PenTool, Cpu, Target } from "lucide-react";

const services = [
  {
    title: "Website Development",
    description: "Lightning-fast, accessible websites built with modern frameworks and cutting-edge tech shinobi skills.",
    icon: MonitorPlay,
    color: "neon-blue"
  },
  {
    title: "UI/UX Design",
    description: "Premium interfaces that captivate and convert, merging high-end minimalism with manga energy.",
    icon: PenTool,
    color: "neon-purple"
  },
  {
    title: "AI Integration",
    description: "Smart AI features seamlessly integrated into your products to automate and elevate.",
    icon: Cpu,
    color: "neon-blue"
  },
  {
    title: "Landing Pages",
    description: "High-converting single pages crafted for impact, speed, and maximum engagement.",
    icon: Target,
    color: "neon-purple"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 max-w-7xl mx-auto bg-background relative z-10">
      <div className="mb-20 text-center md:text-left relative">
         <span className="inline-block px-4 py-1.5 rounded-full bg-neon-purple/20 text-neon-purple font-black text-[10px] tracking-widest uppercase mb-4 border border-neon-purple/20">Shinobi Skills</span>
         <Heading2 className="text-white !font-marker text-5xl md:text-8xl drop-shadow-[0_0_15px_rgba(0,243,255,0.3)]">My Expertise.</Heading2>
         {/* Subtle background glow */}
         <div className="absolute -top-20 -left-20 w-64 h-64 bg-neon-blue/5 blur-[100px] pointer-events-none" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="p-10 md:p-14 rounded-[3rem] bg-[#08080a] border border-white/5 hover:border-white/10 transition-all duration-300 relative overflow-hidden group shadow-2xl"
          >
            {/* Dynamic Glow Overlay */}
            <div className={`absolute -top-20 -right-20 w-64 h-64 bg-${service.color}/5 blur-[100px] group-hover:bg-${service.color}/10 transition-all duration-500`} />
            
            <div className="flex justify-between items-start mb-10 relative z-10">
               <div className={`p-5 rounded-2xl bg-white/[0.03] border border-white/5 text-white group-hover:text-${service.color} group-hover:border-${service.color}/30 transition-all duration-500`}>
                 <service.icon className="w-10 h-10" />
               </div>
               <div className={`w-14 h-14 rounded-full border border-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:shadow-[0_0_15px_rgba(0,243,255,0.4)]`}>
                 <span className={`text-${service.color} font-black text-2xl`}>⚔</span>
               </div>
            </div>
            
            <Heading3 className="mb-4 text-white !font-marker text-3xl md:text-4xl tracking-tight">{service.title}</Heading3>
            <BodyText className="text-white/40 leading-relaxed font-bold text-lg md:text-xl group-hover:text-white/60 transition-colors">{service.description}</BodyText>
            
            {/* Corner Rank Marker */}
            <div className={`absolute bottom-6 right-8 text-[10px] font-black tracking-widest uppercase opacity-10 group-hover:opacity-100 text-${service.color} transition-all`}>
              Rank: S-CLASS
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
