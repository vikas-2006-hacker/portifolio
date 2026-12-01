"use client";

import { useRef, useEffect, useMemo } from "react";
import { Points, BufferGeometry, BufferAttribute, ShaderMaterial, Clock, AdditiveBlending } from "three";

const vertexShader = `
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aSpeed;
  attribute float aDelay;
  attribute vec3 aDirection;

  varying vec3 vColor;
  varying float vAlpha;

  uniform float uTime;
  uniform float uProgress;

  void main() {
    vColor = aColor;

    vec3 pos = position;

    // Animate particles along their direction
    float progress = fract(uTime * aSpeed + aDelay);
    pos += aDirection * progress * 50.0;

    // Add some organic movement
    pos.x += sin(uTime * 0.5 + aDelay * 10.0) * 2.0;
    pos.y += cos(uTime * 0.3 + aDelay * 15.0) * 1.5;
    pos.z += sin(uTime * 0.4 + aDelay * 20.0) * 1.0;

    // Fade in/out based on progress
    vAlpha = smoothstep(0.0, 0.1, progress) * smoothstep(1.0, 0.9, progress);

    // Scale based on depth and progress
    float scale = aSize * (1.0 - progress * 0.5) * (300.0 / length(pos));
    if (scale < 1.0) scale = 1.0;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = scale * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = `
  varying vec3 vColor;
  varying float vAlpha;

  uniform float uTime;

  void main() {
    // Circular particle with soft edges
    vec2 center = gl_PointCoord - 0.5;
    float dist = length(center);
    float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;

    // Add subtle pulsing
    float pulse = 0.8 + sin(uTime * 3.0 + vColor.x * 100.0) * 0.2;

    gl_FragColor = vec4(vColor, alpha * pulse);
  }
`;

interface ParticleBackgroundProps {
  count?: number;
  radius?: number;
  colors?: string[];
}

export const ParticleBackground = ({
  count = 2000,
  radius = 50,
  colors = ["#a855f7", "#0ea5e9", "#06b6d4", "#ec4899", "#ffffff"]
}: ParticleBackgroundProps) => {
  const pointsRef = useRef<Points>(null);
  const clock = useMemo(() => new Clock(), []);

  useEffect(() => {
    if (!pointsRef.current) return;

    const material = pointsRef.current.material as ShaderMaterial;

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      if (material.uniforms) {
        material.uniforms.uTime.value = elapsed;
        material.uniforms.uProgress.value = elapsed * 0.05;
      }

      // Slow rotation of entire particle system
      if (pointsRef.current) {
        pointsRef.current.rotation.y += 0.0001;
        pointsRef.current.rotation.x += 0.00005;
      }

      requestAnimationFrame(animate);
    };

    animate();
  }, [clock]);

  const geometry = useMemo(() => {
    const geo = new BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colorArray = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const delays = new Float32Array(count);
    const directions = new Float32Array(count * 3);

    const colorObjects = colors.map(hex => {
      const c = parseInt(hex.replace("#", ""), 16);
      return [
        ((c >> 16) & 255) / 255,
        ((c >> 8) & 255) / 255,
        (c & 255) / 255,
      ];
    });

    for (let i = 0; i < count; i++) {
      // Spherical distribution
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = radius * (0.3 + Math.random() * 0.7);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      sizes[i] = Math.random() * 3 + 1;

      const color = colorObjects[Math.floor(Math.random() * colorObjects.length)];
      colorArray[i * 3] = color[0];
      colorArray[i * 3 + 1] = color[1];
      colorArray[i * 3 + 2] = color[2];

      speeds[i] = Math.random() * 0.5 + 0.1;
      delays[i] = Math.random();

      // Random direction vectors
      directions[i * 3] = (Math.random() - 0.5) * 2;
      directions[i * 3 + 1] = (Math.random() - 0.5) * 2;
      directions[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }

    geo.setAttribute("position", new BufferAttribute(positions, 3));
    geo.setAttribute("aSize", new BufferAttribute(sizes, 1));
    geo.setAttribute("aColor", new BufferAttribute(colorArray, 3));
    geo.setAttribute("aSpeed", new BufferAttribute(speeds, 1));
    geo.setAttribute("aDelay", new BufferAttribute(delays, 1));
    geo.setAttribute("aDirection", new BufferAttribute(directions, 3));

    return geo;
  }, [count, radius, colors]);

  const material = useMemo(() => new ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    vertexColors: true,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
    },
  }), []);

  return (
    <points ref={pointsRef} geometry={geometry} material={material} />
  );
};