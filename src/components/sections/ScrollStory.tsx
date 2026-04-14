"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Heading2 } from "@/components/ui/Typography";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const stories = [
  { id: 1, title: "Exquisite aesthetics that command attention." },
  { id: 2, title: "Lightning performance that drives conversion." },
  { id: 3, title: "Engineered specifically for your growth." }
];

export default function ScrollStory() {
  const containerRef = useRef<HTMLElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    if (!containerRef.current) return;

    const sections = gsap.utils.toArray(textRefs.current) as HTMLElement[];

    sections.forEach((section) => {
      gsap.fromTo(section, 
        { opacity: 0, scale: 0.95, y: 100 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          scrollTrigger: {
            trigger: section,
            start: "top center+=200",
            end: "bottom center-=200",
            scrub: true,
          }
        }
      );
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative bg-background text-foreground py-20 z-10">
      {stories.map((story, index) => (
        <div 
          key={story.id} 
          className="h-[60vh] flex items-center justify-center sticky top-0"
          style={{ zIndex: index }}
        >
          <div 
            ref={(el) => { textRefs.current[index] = el; }}
            className="w-full h-full bg-background flex flex-col text-center items-center justify-center p-8 rounded-[4rem] group relative"
          >
            {/* Background Decorative Element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.02] pointer-events-none select-none overflow-hidden">
               <span className="text-[40rem] font-marker leading-none absolute -top-20 -left-20">侍</span>
            </div>

            <Heading2 className="text-white tracking-tighter max-w-5xl leading-[0.8] group-hover:scale-105 transition-transform duration-700 uppercase font-black relative z-10">
              {story.title}
            </Heading2>
            <div className="mt-8 w-24 h-2 bg-teal-mint rounded-full opacity-20 group-hover:w-48 transition-all duration-700 relative z-10" />
            
            {/* Floating Tech Ornaments */}
            <div className={`absolute top-10 ${index % 2 === 0 ? 'right-10' : 'left-10'} opacity-20 group-hover:opacity-100 transition-all duration-1000`}>
               <div className="w-16 h-16 border border-teal-mint/30 rounded-full flex items-center justify-center animate-spin-slow">
                  <div className="w-2 h-2 bg-teal-mint rounded-full" />
               </div>
            </div>
          </div>

        </div>
      ))}
    </section>
  );
}

