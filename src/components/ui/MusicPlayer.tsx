"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { VolumeX } from "lucide-react";

const TARGET_VOLUME = 0.25;
const FADE_IN_DURATION = 1500; // 1.5 seconds for snappier entry
const FADE_OUT_DURATION = 1500; // 1.5 seconds

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  // Audio state refs to avoid re-render cycles
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isAutoPlayAttempted = useRef(false);
  const isPlayingRef = useRef(false);

  const fadeIn = useCallback(() => {
    if (!audioRef.current) return;
    if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);

    const stepSize = 0.005;
    const intervalTime = FADE_IN_DURATION / (TARGET_VOLUME / stepSize);

    fadeIntervalRef.current = setInterval(() => {
      if (!audioRef.current) return;
      if (audioRef.current.volume < TARGET_VOLUME) {
        audioRef.current.volume = Math.min(TARGET_VOLUME, audioRef.current.volume + stepSize);
      } else {
        if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
      }
    }, intervalTime);
  }, []);

  const fadeOut = useCallback((callback?: () => void) => {
    if (!audioRef.current) return;
    if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);

    const stepSize = 0.01;
    const intervalTime = FADE_OUT_DURATION / (audioRef.current.volume / stepSize);

    fadeIntervalRef.current = setInterval(() => {
      if (!audioRef.current) return;
      if (audioRef.current.volume > 0) {
        audioRef.current.volume = Math.max(0, audioRef.current.volume - stepSize);
      } else {
        if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
        if (callback) callback();
      }
    }, intervalTime);
  }, []);

  const handlePlay = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.play().then(() => {
      setIsPlaying(true);
      isPlayingRef.current = true;
      fadeIn();
    }).catch((err) => {
      console.warn("Autoplay blocked. Waiting for interaction.", err);
    });
  }, [fadeIn]);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      fadeOut(() => {
        audioRef.current?.pause();
        setIsPlaying(false);
        isPlayingRef.current = false;
      });
    } else {
      handlePlay();
    }
  };

  useEffect(() => {
    // Muted Autoplay Hack (Bypasses most browser blocks)
    if (!audioRef.current) {
      const audio = new Audio("/music/2.mp3");
      audio.loop = true;
      audio.muted = true; // Essential for autoplay
      audio.volume = 0.02; // Pre-set volume
      audioRef.current = audio;
      
      // Try to play immediately (allowed because muted)
      audio.play().then(() => {
        setIsPlaying(true);
        isPlayingRef.current = true;
      }).catch(err => console.warn("Muted autoplay also blocked:", err));
    }

    const handleInitiate = () => {
      handlePlay();
    };

    const handleFirstInteraction = () => {
      if (audioRef.current && audioRef.current.muted) {
        audioRef.current.muted = false; // Unmute
        fadeIn(); // Start the audible experience
      }
      ["mousedown", "keydown", "touchstart", "scroll", "wheel", "click"].forEach(event => {
        window.removeEventListener(event, handleFirstInteraction);
      });
    };

    window.addEventListener("initiate-music", handleInitiate);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (audioRef.current && !audioRef.current.paused) {
          fadeOut();
        }
      } else {
        if (isPlayingRef.current && audioRef.current) {
          fadeIn();
        }
      }
    };

    ["mousedown", "keydown", "touchstart", "scroll", "wheel", "click"].forEach(event => {
      window.addEventListener(event, handleFirstInteraction);
    });

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("initiate-music", handleInitiate);
      ["mousedown", "keydown", "touchstart", "scroll", "wheel", "click"].forEach(event => {
        window.removeEventListener(event, handleFirstInteraction);
      });
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
    };
  }, [fadeIn, fadeOut]);

  return (
    <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[100] flex items-center gap-4">
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="bg-black/60 backdrop-blur-xl border border-white/10 px-5 py-2 rounded-full hidden md:block"
          >
            <span className="text-[10px] font-black text-yellow-400 uppercase tracking-widest whitespace-nowrap">
              {isPlaying ? "Core Audio: Transmitting" : "Core Audio: Standby"}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={toggleMusic}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={`relative w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center transition-all duration-500 border-2 ${
          isPlaying 
            ? "bg-yellow-400/20 border-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.4)]" 
            : "bg-white/5 border-white/10 grayscale opacity-50 hover:grayscale-0 hover:opacity-100"
        }`}
      >
        {isPlaying && (
          <motion.div
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-yellow-400 rounded-full"
          />
        )}

        <div className="relative z-10 text-white">
          {isPlaying ? (
            <div className="flex items-center gap-0.5">
               <motion.div 
                 animate={{ height: [8, 16, 8] }} 
                 transition={{ repeat: Infinity, duration: 0.8 }} 
                 className="w-1 bg-white rounded-full" 
               />
               <motion.div 
                 animate={{ height: [12, 6, 12] }} 
                 transition={{ repeat: Infinity, duration: 0.6 }} 
                 className="w-1 bg-white rounded-full" 
               />
               <motion.div 
                 animate={{ height: [6, 14, 6] }} 
                 transition={{ repeat: Infinity, duration: 0.7 }} 
                 className="w-1 bg-white rounded-full" 
               />
            </div>
          ) : (
            <VolumeX className="w-6 h-6" />
          )}
        </div>
      </motion.button>
    </div>
  );
}
