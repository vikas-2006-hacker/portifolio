"use client";

import { useRef, useEffect, useMemo } from "react";
import { Mesh, SphereGeometry, ShaderMaterial, Vector2, Clock } from "three";

const vertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;

  uniform float uTime;
  uniform float uMouseX;
  uniform float uMouseY;

  #define PI 3.14159265359

  float noise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float n = dot(i, vec3(1.0, 57.0, 113.0));
    float res = mix(
      mix(
        mix(sin(n + 333.0) * 43758.5453, sin(n + 57.0 + 333.0) * 43758.5453, f.x),
        mix(sin(n + 113.0 + 333.0) * 43758.5453, sin(n + 57.0 + 113.0 + 333.0) * 43758.5453, f.x), f.y),
      mix(
        mix(sin(n + 333.0 + 333.0) * 43758.5453, sin(n + 57.0 + 333.0 + 333.0) * 43758.5453, f.x),
        mix(sin(n + 113.0 + 333.0 + 333.0) * 43758.5453, sin(n + 57.0 + 113.0 + 333.0 + 333.0) * 43758.5453, f.x), f.y), f.z);
    return fract(res) * 2.0 - 1.0;
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p *= 2.0;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;

    float time = uTime * 0.3;
    float distortion = fbm(position * 1.5 + time) * 0.15;

    vec3 newPosition = position + normal * distortion;

    // Mouse influence
    float mouseDist = distance(vec2(uMouseX, uMouseY), vec2(vUv.x, vUv.y));
    float mouseInfluence = smoothstep(0.5, 0.0, mouseDist) * 0.1;
    newPosition += normal * mouseInfluence;

    vec4 mvPosition = modelViewMatrix * vec4(newPosition, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;

  uniform float uTime;
  uniform vec2 uResolution;

  #define PI 3.14159265359

  vec3 hsv2rgb(vec3 c) {
    vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
    vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
    return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
  }

  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    vec3 viewDir = normalize(-vPosition);
    float fresnel = pow(1.0 - dot(vNormal, viewDir), 2.5);

    // Animated color shifts
    float hue = 0.75 + sin(uTime * 0.15) * 0.1 + cos(uTime * 0.1) * 0.05;
    vec3 baseColor = hsv2rgb(vec3(hue, 0.8, 0.9));
    vec3 glowColor = hsv2rgb(vec3(0.6 + sin(uTime * 0.2) * 0.15, 0.9, 1.0));
    vec3 coreColor = hsv2rgb(vec3(0.85 + cos(uTime * 0.12) * 0.1, 0.6, 1.0));

    // Noise pattern
    float n = noise(vUv * 10.0 + uTime * 0.5) * 0.5;

    vec3 color = mix(baseColor, glowColor, fresnel * 0.8 + n * 0.3);
    color = mix(color, coreColor, fresnel * 0.5);

    // Add scanline effect
    float scanline = sin(vUv.y * 200.0 + uTime * 5.0) * 0.02;
    color += scanline;

    // Center highlight
    float centerGlow = smoothstep(1.0, 0.0, length(vUv - 0.5) * 2.0);
    color += vec3(1.0, 0.9, 1.0) * centerGlow * 0.3 * (0.5 + sin(uTime * 2.0) * 0.5);

    float alpha = 0.3 + fresnel * 0.7;

    gl_FragColor = vec4(color, alpha);
  }
`;

interface FloatingSphereProps {
  size?: number;
  position?: [number, number, number];
  rotationSpeed?: number;
}

export const FloatingSphere = ({
  size = 2.5,
  position = [0, 0, 0],
  rotationSpeed = 0.02
}: FloatingSphereProps) => {
  const meshRef = useRef<Mesh>(null);
  const clock = useMemo(() => new Clock(), []);
  const mouseRef = useRef(new Vector2(0, 0));
  const targetMouseRef = useRef(new Vector2(0, 0));

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      targetMouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      targetMouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (!meshRef.current) return;

    const animate = () => {
      const mesh = meshRef.current;
      if (!mesh) return;

      const elapsed = clock.getElapsedTime();

      // Smooth mouse following
      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.05;

      // Rotation
      mesh.rotation.y += rotationSpeed * 0.5;
      mesh.rotation.x += rotationSpeed * 0.2;

      // Update shader uniforms
      if (mesh.material instanceof ShaderMaterial) {
        mesh.material.uniforms.uTime.value = elapsed;
        mesh.material.uniforms.uMouseX.value = mouseRef.current.x * 0.5 + 0.5;
        mesh.material.uniforms.uMouseY.value = mouseRef.current.y * 0.5 + 0.5;
      }

      requestAnimationFrame(animate);
    };

    animate();
  }, [clock, rotationSpeed]);

  const geometry = useMemo(() => new SphereGeometry(size, 64, 64), [size]);

  const material = useMemo(() => new ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    side: 2,
    uniforms: {
      uTime: { value: 0 },
      uMouseX: { value: 0.5 },
      uMouseY: { value: 0.5 },
      uResolution: { value: new Vector2(window.innerWidth, window.innerHeight) },
    },
  }), []);

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      material={material}
      position={position}
      scale={1}
    />
  );
};