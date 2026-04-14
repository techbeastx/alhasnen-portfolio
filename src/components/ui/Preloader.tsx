"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heading2 } from "@/components/ui/Typography";
import { Zap } from "lucide-react";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setShowButton(true);
          return 100;
        }
        return prev + 1.5;
      });
    }, 30);

    return () => clearInterval(timer);
  }, []);

  const handleEnter = () => {
    setLoading(false);
    // Dispatch event for MusicPlayer to start
    window.dispatchEvent(new CustomEvent("initiate-music"));
    // Ensure the site is scrollable
    document.body.style.overflow = "unset";
  };

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    }
  }, [loading]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[1000] bg-[#050507] flex flex-col items-center justify-center p-6"
        >
          {/* Neon Background Accents */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-blue/10 blur-[150px] rounded-full" />
          
          <div className="relative text-center space-y-8 max-w-md w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="flex justify-center mb-8">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-blue">
                   <Zap size={32} className="animate-pulse" />
                </div>
              </div>
              <Heading2 className="text-white !font-teko !text-4xl tracking-[0.2em] uppercase">
                Initializing System
              </Heading2>
              <div className="flex justify-between items-center text-[10px] font-black font-syncopate text-white/30 tracking-widest">
                <span>Core_Nexus_v2.4</span>
                <span>{Math.floor(progress)}%</span>
              </div>
            </motion.div>

            {/* Progress Bar Container */}
            <div className="relative h-1 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
              <motion.div
                className="absolute inset-y-0 left-0 bg-neon-blue shadow-[0_0_15px_#00f3ff]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <AnimatePresence>
              {showButton && (
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleEnter}
                  className="w-full py-5 bg-neon-blue text-black font-black font-syncopate text-xs tracking-[0.3em] uppercase rounded-2xl shadow-[0_0_40px_rgba(0,243,255,0.4)] hover:shadow-[0_0_60px_rgba(0,243,255,0.6)] transition-all"
                >
                  Initiate Core
                </motion.button>
              )}
            </AnimatePresence>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-[9px] font-bold font-syncopate text-white/10 tracking-widest uppercase"
            >
              Connection Protocol: Secure // AES_256
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
