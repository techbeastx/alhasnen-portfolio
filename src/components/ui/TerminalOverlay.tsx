"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Terminal as TerminalIcon, ChevronRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";

interface TerminalOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_LOGS = [
  "INITIALIZING SHINOBI_OS v2.4.0...",
  "BOOTING CORE MODULES...",
  "ESTABLISHING SECURE CONNECTION...",
  "BYPASSING FIREWALLS...",
  "ACCESS GRANTED: USER_AL_HASNEN",
  "LOADING PROJECTS...",
  "OPTIMIZING PERFORMANCE...",
  "SYSTEM READY."
];

export default function TerminalOverlay({ isOpen, onClose }: TerminalOverlayProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setLogs([]);
      let i = 0;
      const interval = setInterval(() => {
        if (i < INITIAL_LOGS.length) {
          setLogs(prev => [...prev, INITIAL_LOGS[i]]);
          i++;
        } else {
          clearInterval(interval);
        }
      }, 300);
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, backdropFilter: "blur(0px)" }}
          animate={{ opacity: 1, scale: 1, backdropFilter: "blur(20px)" }}
          exit={{ opacity: 0, scale: 0.9, backdropFilter: "blur(0px)" }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/40"
        >
          <div className="w-full max-w-3xl bg-[#0a0a0c] border border-white/10 rounded-3xl shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col h-[60vh]">
            
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-8 py-5 border-b border-white/5 bg-white/[0.02]">
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-lg bg-neon-blue/20 text-neon-blue">
                  <TerminalIcon size={18} />
                </div>
                <span className="font-syncopate text-[10px] font-bold text-white/50 tracking-widest uppercase">SHINOBI_TERMINAL // SESSION_LIVE</span>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-red-500/20 hover:text-red-500 transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Terminal Body */}
            <div 
              ref={scrollRef}
              className="flex-1 p-8 font-mono text-sm overflow-y-auto space-y-4 scrollbar-hide"
            >
              {logs.map((log, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i} 
                  className="flex items-start gap-4"
                >
                  <span className="text-neon-blue/40 shrink-0">[{new Date().toLocaleTimeString()}]</span>
                  <span className={log?.includes("GRANTE") ? "text-green-400 font-bold" : "text-white/80"}>
                    {log}
                  </span>
                </motion.div>
              ))}
              
              {logs.length === INITIAL_LOGS.length && (
                <div className="flex items-center gap-3 text-neon-blue">
                   <ChevronRight size={16} />
                   <motion.div 
                     animate={{ opacity: [0, 1, 0] }}
                     transition={{ repeat: Infinity, duration: 0.8 }}
                     className="w-2 h-5 bg-neon-blue"
                   />
                </div>
              )}
            </div>

            {/* Terminal Footer */}
            <div className="px-8 py-5 border-t border-white/5 bg-white/[0.01]">
               <div className="flex justify-between items-center text-[9px] font-bold text-white/20 tracking-widest uppercase">
                  <span>Location: Global_CDN</span>
                  <span>Encryption: AES-256-GCM</span>
                  <span>Latency: 14ms</span>
               </div>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
