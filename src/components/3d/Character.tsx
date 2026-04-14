"use client";

import { useFrame } from "@react-three/fiber";
import { useRef, useMemo, useState, useEffect } from "react";
import * as THREE from "three";
import { Float } from "@react-three/drei";

export default function Character() {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const materialRef2 = useRef<THREE.ShaderMaterial>(null);
  const materialRef3 = useRef<THREE.ShaderMaterial>(null);
  const materialRef4 = useRef<THREE.ShaderMaterial>(null);
  
  const [revealProgress, setRevealProgress] = useState(0);

  // Intro Sequence: Darkness fade-in / fog reveal
  useEffect(() => {
    let animationFrame: number;
    const startTime = Date.now();
    const duration = 2500; // 2.5 seconds to fully reveal

    const animateReveal = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1.0);
      setRevealProgress(progress);
      
      if (progress < 1.0) {
        animationFrame = requestAnimationFrame(animateReveal);
      }
    };

    animationFrame = requestAnimationFrame(animateReveal);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  // Energy silhouette shader
  const shaderArgs = useMemo(() => {
    return {
      uniforms: {
        time: { value: 0 },
        reveal: { value: 0.0 }, // 0 to 1
        baseColor: { value: new THREE.Color("#3aa0ff") }, // Electric blue
        coreColor: { value: new THREE.Color("#ffffff") },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        uniform float time;

        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform float reveal;
        uniform vec3 baseColor;
        uniform vec3 coreColor;
        
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPosition;

        void main() {
          vec3 normal = normalize(vNormal);
          vec3 viewDir = normalize(vViewPosition);
          
          // Fresnel glow effect
          float fresnel = dot(viewDir, normal);
          fresnel = clamp(1.0 - fresnel, 0.0, 1.0);
          fresnel = pow(fresnel, 3.0);
          
          // Pulsing energy
          float pulse = sin(time * 2.0 - vUv.y * 10.0) * 0.5 + 0.5;
          
          vec3 finalColor = mix(coreColor, baseColor, fresnel);
          finalColor += baseColor * pulse * 0.5;
          finalColor *= 2.0; // bloom intensity
          
          // Multiply by reveal for fade-in
          float alpha = smoothstep(0.0, 0.5, reveal) * (fresnel + 0.2);
          
          gl_FragColor = vec4(finalColor, alpha * reveal);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    };
  }, []);

  useFrame((state, delta) => {
    [materialRef, materialRef2, materialRef3, materialRef4].forEach(ref => {
      if (ref.current) {
        ref.current.uniforms.time.value += delta;
        ref.current.uniforms.reveal.value = revealProgress;
      }
    });

    if (groupRef.current) {
      // Subtle mouse tracking for parallax
      const targetRotationY = (state.pointer.x * Math.PI) / 8;
      const targetRotationX = -(state.pointer.y * Math.PI) / 16;
      
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.05);
    }
  });

  return (
    <group ref={groupRef} position={[0, -1.5, -2]}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        {/* Abstract Stylized Humanoid (Energy Avatar) */}
        
        {/* Head */}
        <mesh position={[0, 2.8, 0]}>
          <sphereGeometry args={[0.5, 32, 32]} />
          <shaderMaterial ref={materialRef} args={[shaderArgs]} />
        </mesh>

        {/* Torso */}
        <mesh position={[0, 1.0, 0]}>
          <cylinderGeometry args={[0.7, 0.4, 2.5, 32]} />
          <shaderMaterial ref={materialRef2} args={[shaderArgs]} />
        </mesh>
        
        {/* Shoulders */}
        <mesh position={[-1.0, 1.8, 0]} rotation={[0, 0, Math.PI / 6]}>
          <capsuleGeometry args={[0.25, 1.2, 16, 16]} />
          <shaderMaterial ref={materialRef3} args={[shaderArgs]} />
        </mesh>
        <mesh position={[1.0, 1.8, 0]} rotation={[0, 0, -Math.PI / 6]}>
          <capsuleGeometry args={[0.25, 1.2, 16, 16]} />
          <shaderMaterial ref={materialRef4} args={[shaderArgs]} />
        </mesh>

        {/* Floating Rings (Tech Aura) */}
        <mesh position={[0, 1.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.5, 1.6, 64]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={revealProgress * 0.4} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
        </mesh>
        <mesh position={[0, 2.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.0, 1.1, 64]} />
          <meshBasicMaterial color="#3aa0ff" transparent opacity={revealProgress * 0.5} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
        </mesh>
      </Float>
    </group>
  );
}
