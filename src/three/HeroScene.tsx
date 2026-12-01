"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Mesh } from "three";

const SculpturalForm = () => {
  const formRef = useRef<Mesh>(null);

  useFrame(({ clock }, delta) => {
    const form = formRef.current;
    if (!form) return;

    const elapsed = clock.getElapsedTime();
    form.rotation.y += delta * 0.12;
    form.rotation.x = Math.sin(elapsed * 0.24) * 0.12;
    form.position.y = Math.sin(elapsed * 0.35) * 0.08;
  });

  return (
    <mesh ref={formRef}>
      <icosahedronGeometry args={[1.65, 3]} />
      <meshPhysicalMaterial
        color="#7387ad"
        metalness={0.42}
        roughness={0.24}
        clearcoat={0.9}
        clearcoatRoughness={0.18}
        transmission={0.08}
        thickness={0.5}
        emissive="#263653"
        emissiveIntensity={0.12}
      />
    </mesh>
  );
};

export const HeroScene = () => (
  <div className="relative h-full w-full" aria-hidden="true">
    <Canvas
      camera={{ position: [0, 0, 6.4], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ background: "transparent", pointerEvents: "none" }}
    >
      <ambientLight intensity={0.65} color="#c7d4ee" />
      <directionalLight position={[4, 5, 4]} intensity={1.7} color="#f0edff" />
      <pointLight position={[-3, 1, 3]} intensity={2.2} color="#8b78e8" />
      <pointLight position={[3, -2, -2]} intensity={1.8} color="#779dd9" />
      <SculpturalForm />
    </Canvas>
  </div>
);
