"use client";

import { motion } from "framer-motion";
import { Heading2, Heading3, BodyText } from "@/components/ui/Typography";
import Button from "@/components/ui/Button";

const projects = [
  {
    title: "Yantra Salon Website",
    category: "Web Engineering",
    description: "A premium luxury experience built with nature-inspired animations and elite performance shinobi skills.",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2000&auto=format&fit=crop",
    link: "https://yantra-salon-website.vercel.app",
    color: "neon-blue"
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 px-6 max-w-7xl mx-auto bg-background relative z-10">
      <div className="mb-24 text-center md:text-left relative">
        <span className="inline-block px-4 py-1.5 rounded-full bg-neon-blue/20 text-neon-blue font-black text-[10px] tracking-widest uppercase mb-4">Completed Missions</span>
        <Heading2 className="text-white !font-marker text-4xl md:text-8xl">Selected Work.</Heading2>
      </div>

      <div className="space-y-40">
        {projects.map((project, idx) => (
          <div key={idx} className={`flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-16 group items-center`}>
            {/* Project Image Shell */}
            <div className="w-full md:w-[60%] relative">
              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                className={`relative aspect-[16/10] overflow-hidden bg-[#0a0a0c] rounded-[2rem] md:rounded-[4rem] p-2 md:p-4 border border-white/5 group-hover:border-${project.color}/30 transition-all duration-700 shadow-3xl`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={project.image} 
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover rounded-[3rem] transform group-hover:scale-105 transition-transform duration-1000 ease-out grayscale-[0.5] group-hover:grayscale-0" 
                />
              </motion.div>
              
              {/* Corner Accent (Inspired by Image 2 design) */}
              <div className={`absolute -top-6 -left-6 w-32 h-32 bg-${project.color}/10 backdrop-blur-3xl rounded-[2.5rem] -z-10 group-hover:scale-110 transition-transform`} />
              <div className={`absolute -bottom-6 -right-6 w-24 h-24 bg-neon-purple/5 blur-[50px] -z-10`} />
            </div>
            
            <div className="w-full md:w-[40%] space-y-8 px-4">
              <span className={`inline-block px-4 py-1 rounded-xl bg-${project.color}/10 text-${project.color} font-black text-[10px] tracking-widest uppercase border border-${project.color}/10`}>
                {project.category}
              </span>
              <Heading3 className="text-white !font-marker text-2xl md:text-6xl leading-tight group-hover:text-neon-blue transition-colors">
                {project.title}
              </Heading3>
              <BodyText className="text-white/40 font-bold leading-relaxed text-base md:text-xl">
                {project.description}
              </BodyText>
              
              <div className="pt-8 flex gap-4">
                <a href={project.link}>
                  <Button variant="outline" className={`border-${project.color}/20 text-white hover:border-${project.color} hover:bg-${project.color} hover:text-black rounded-xl py-5 px-12 text-xs font-black uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)]`}>
                    View Mission
                  </Button>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


