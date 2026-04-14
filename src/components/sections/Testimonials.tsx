"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heading2, BodyText } from "@/components/ui/Typography";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "CEO, Yantra Salon",
    text: "Al Hasnen completely transformed our digital presence. The website feels like a luxury experience, mirroring our physical salon perfectly.",
  },
  {
    name: "David Chen",
    role: "Founder, TechFlow AI",
    text: "The UI/UX design is world-class. Our user retention skyrocketed by 40% after implementing Al Hasnen's dashboard redesign.",
  }
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (containerRef.current) {
      setWidth(containerRef.current.scrollWidth - containerRef.current.offsetWidth);
    }
  }, []);

  return (
    <section id="stories" className="py-24 bg-background overflow-hidden relative z-10">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <Heading2 className="text-cream uppercase tracking-tighter">Client Stories.</Heading2>
      </div>

      <motion.div ref={containerRef} className="cursor-grab overflow-hidden active:cursor-grabbing px-6 max-w-[100vw]">
        <motion.div 
          drag="x" 
          dragConstraints={{ right: 80, left: -width }}
          whileTap={{ cursor: "grabbing" }}
          className="flex gap-8 w-max"
        >
          {testimonials.map((test, index) => (
            <div 
              key={index} 
              className="min-w-[300px] sm:min-w-[450px] p-10 md:p-12 rounded-[3.5rem] bg-white/5 backdrop-blur-3xl border border-white/5 shadow-2xl hover:border-teal-mint/40 transition-all duration-500 group"
            >
              {/* Quote marks */}
              <div className="text-teal-mint/50 text-6xl font-black leading-none mb-6 group-hover:scale-110 transition-transform duration-500">“</div>
              <BodyText className="mb-8 text-cream/70 font-medium italic text-lg md:text-xl leading-relaxed">{test.text}</BodyText>
              <div className="pt-6 border-t border-white/5 flex flex-col">
                <strong className="text-2xl text-cream font-black uppercase tracking-tight mb-1">{test.name}</strong>
                <span className="text-xs text-teal-mint tracking-widest uppercase font-black">{test.role}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

