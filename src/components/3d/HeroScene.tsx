"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Sparkles, Float } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import Katana from "./Katana";
import Character from "./Character";
import { Suspense, useEffect, useState } from "react";
import * as THREE from "three";

export default function HeroScene() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="absolute inset-0 z-0 h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: false, powerPreference: "high-performance", toneMapping: THREE.ReinhardToneMapping }}
      >
        <color attach="background" args={["#16362d"]} />
        <Suspense fallback={null}>
          <Environment preset="city" />
          <ambientLight intensity={0.5} />
          
          <Character />
          
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <Katana />
          </Float>

          {/* Anime energy particles */}
          {!isMobile && (
            <Sparkles 
              count={70} 
              scale={10} 
              size={3} 
              speed={0.4} 
              opacity={0.4} 
              color="#3aa0ff" 
            />
          )}

          <EffectComposer>
            <Bloom 
              luminanceThreshold={1.0} 
              mipmapBlur 
              intensity={isMobile ? 1.0 : 1.5} 
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
      
      {/* Light gradient overlay for blending into page content */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#030305] pointer-events-none" />
    </div>
  );
}
