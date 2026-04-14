"use client";

import React, { useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { Float, PerspectiveCamera } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

function Katanas() {
  const group = useRef<THREE.Group>(null);

  // Mouse tracking
  const mouse = useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    
    // EXTREMELY Smooth & Slow tilt katanas based on mouse (Cinematic feel)
    const targetX = mouse.current.y * 0.12;
    const targetY = mouse.current.x * 0.12;
    
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.025);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, 0.025);

    // Subtle breathing animation
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
  });

  return (
    <group ref={group}>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
        {/* Procedural Blue Katana */}
        <mesh position={[-1.5, 0, 0]} rotation={[0, 0, -Math.PI / 6.5]}>
          <cylinderGeometry args={[0.02, 0.02, 12, 8]} />
          <meshStandardMaterial 
            color="#00f3ff" 
            emissive="#00f3ff"
            emissiveIntensity={10}
            toneMapped={false}
          />
        </mesh>

        {/* Procedural Purple Katana */}
        <mesh position={[1.5, 0, 0.1]} rotation={[0, 0, Math.PI / 6.5]}>
          <cylinderGeometry args={[0.02, 0.02, 12, 8]} />
          <meshStandardMaterial 
            color="#b026ff" 
            emissive="#b026ff"
            emissiveIntensity={10}
            toneMapped={false}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroKatana() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas gl={{ alpha: true, antialias: true }} dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 15]} fov={50} />
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00f3ff" />
        
        <Katanas />

        <EffectComposer>
          <Bloom 
             luminanceThreshold={0.2} 
             mipmapBlur 
             intensity={1.2} 
             radius={0.4}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}

