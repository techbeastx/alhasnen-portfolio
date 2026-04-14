"use client";

import { useFrame } from "@react-three/fiber";
import { useRef, useMemo, useState } from "react";
import * as THREE from "three";

export default function Katana() {
  const groupRef = useRef<THREE.Group>(null);
  const bladeMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const [hovered, setHovered] = useState(false);
  const intensityTarget = useRef(1.0);
  
  // Custom GLSL shader for the glowing blade
  const shaderArgs = useMemo(() => {
    return {
      uniforms: {
        time: { value: 0 },
        color1: { value: new THREE.Color("#ffffff") },
        color2: { value: new THREE.Color("#f5c542") },
        intensityMultiplier: { value: 1.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vPosition;
        void main() {
          vUv = uv;
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 color1;
        uniform vec3 color2;
        uniform float intensityMultiplier;
        varying vec2 vUv;
        varying vec3 vPosition;

        void main() {
          // Flowing energy effect
          float noise = sin(vUv.y * 30.0 - time * 15.0) * 0.5 + 0.5;
          float lightningFlicker = step(0.95, sin(time * 50.0 + vUv.y * 100.0)) * 0.5; // Eratic lightning arcs
          
          float edgeGlow = smoothstep(0.3, 0.5, abs(vUv.x - 0.5));
          
          vec3 finalColor = mix(color1, color2, vUv.y);
          // Boost intensity at edges and blend noise + flicker
          finalColor += finalColor * edgeGlow * (noise + lightningFlicker) * 4.0;
          
          finalColor *= intensityMultiplier; // React to hover state
          // Extra brightness overall for Bloom pipeline
          finalColor *= 3.0;

          gl_FragColor = vec4(finalColor, 1.0);
        }
      `
    };
  }, []);

  useFrame((state, delta) => {
    if (bladeMaterialRef.current) {
      bladeMaterialRef.current.uniforms.time.value += delta;
      
      // Smoothly animate shader intensity
      intensityTarget.current = THREE.MathUtils.lerp(
        intensityTarget.current,
        hovered ? 2.5 : 1.0,
        0.1
      );
      bladeMaterialRef.current.uniforms.intensityMultiplier.value = intensityTarget.current;
    }
    
    if (groupRef.current) {
      // Idle floating motion handled by Float component in Scene, 
      // here we just handle Parallax tilt
      const targetRotationY = (state.pointer.x * Math.PI) / 6;
      const targetRotationX = -(state.pointer.y * Math.PI) / 6;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.05);
    }
  });

  return (
    <group 
      ref={groupRef} 
      position={[2.0, 0, -1]} 
      rotation={[0, 0, -Math.PI / 4]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Blade */}
      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[0.08, 4.5, 0.35]} />
        <shaderMaterial 
          ref={bladeMaterialRef} 
          args={[shaderArgs]} 
          transparent 
          toneMapped={false}
        />
      </mesh>
      
      {/* Tsuba (Guard) */}
      <mesh position={[0, -0.25, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.1, 16]} />
        <meshStandardMaterial color="#111111" roughness={0.4} metalness={0.8} />
      </mesh>
      
      {/* Handle (Tsuka) */}
      <mesh position={[0, -1.0, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 1.4, 16]} />
        <meshStandardMaterial color="#050505" roughness={0.9} />
      </mesh>

      {/* Pommel */}
      <mesh position={[0, -1.75, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.1, 16]} />
        <meshStandardMaterial color="#888888" roughness={0.3} metalness={0.9} />
      </mesh>
    </group>
  );
}
