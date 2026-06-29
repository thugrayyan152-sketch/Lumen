"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, MeshDistortMaterial } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

/**
 * ONE lightweight decorative element: a low-detail icosahedron with a subtle
 * distort material. detail={2} keeps the poly count tiny. No post-processing,
 * no shadows, capped DPR. This is purely a hero accent.
 */
function Knot() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    // Slow, cheap rotation. Frame-rate independent.
    ref.current.rotation.x += delta * 0.12;
    ref.current.rotation.y += delta * 0.18;
  });

  return (
    <Float speed={1.1} rotationIntensity={0.4} floatIntensity={0.9}>
      <Icosahedron ref={ref} args={[1.35, 2]}>
        <MeshDistortMaterial
          color="#c6f24e"
          emissive="#9bc52f"
          emissiveIntensity={0.18}
          roughness={0.18}
          metalness={0.55}
          distort={0.32}
          speed={1.4}
          flatShading
        />
      </Icosahedron>
    </Float>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas
      // Cap pixel ratio at 1.5 — sharp enough, much lighter than retina 3x.
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      camera={{ position: [0, 0, 4.2], fov: 42 }}
      frameloop="always"
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} color="#ffffff" />
      <directionalLight position={[-4, -2, -3]} intensity={0.8} color="#c6f24e" />
      <Knot />
    </Canvas>
  );
}
