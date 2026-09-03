"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const heroInterior = "/assets/hero-interior.jpg";

const vertex = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(pos.x * 1.4 + uTime * 0.35) * cos(pos.y * 1.1 + uTime * 0.28);
    pos.z += wave * 0.09;
    pos.z += (uMouse.x * pos.x + uMouse.y * pos.y) * 0.06;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform sampler2D uTex;
  uniform vec2 uMouse;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vec2 uv = vUv;
    // parallax depth offset driven by pointer
    uv += uMouse * 0.014;
    // slow breathing zoom
    uv = (uv - 0.5) * (1.0 - 0.02 * sin(uTime * 0.15)) + 0.5;
    vec3 col = texture2D(uTex, uv).rgb;
    // warm grade + subtle vignette
    col = mix(col, col * vec3(1.04, 0.99, 0.93), 0.6);
    float d = distance(vUv, vec2(0.5));
    col *= smoothstep(1.05, 0.28, d) * 0.35 + 0.72;
    gl_FragColor = vec4(col, 1.0);
  }
`;

function DepthPlane() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const texture = useTexture(heroInterior);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uTex: { value: texture },
    }),
    [texture],
  );

  useFrame((state, delta) => {
    if (!mat.current) return;
    mat.current.uniforms["uTime"]!.value += delta;
    const m = mat.current.uniforms["uMouse"]!.value as THREE.Vector2;
    m.x += (state.pointer.x - m.x) * 0.045;
    m.y += (state.pointer.y - m.y) * 0.045;
  });

  // cover the viewport, keeping the image aspect
  const aspect = 1920 / 1088;
  const height = Math.max(viewport.height, viewport.width / aspect);
  const width = height * aspect;

  return (
    <mesh scale={[width, height, 1]}>
      <planeGeometry args={[1, 1, 96, 96]} />
      <shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 2.4], fov: 45 }}
      gl={{ antialias: true, alpha: false }}
      className="h-full w-full"
    >
      <color attach="background" args={["#3d3229"]} />
      <DepthPlane />
    </Canvas>
  );
}
