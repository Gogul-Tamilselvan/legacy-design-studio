"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const heroInterior = "/assets/hero-interior.jpg";

/* ── Depth-displaced interior plane ──────────────────────────────────────
   A subdivided plane textured with the hero interior. The vertex shader
   pushes vertices along Z with a slow travelling wave plus a pointer-driven
   tilt, so the still photograph gains a gentle, breathing parallax. The
   fragment shader adds a warm grade + vignette and a soft pointer parallax
   on the sampled UVs. */

const vertex = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(pos.x * 1.4 + uTime * 0.32) * cos(pos.y * 1.1 + uTime * 0.26);
    pos.z += wave * 0.09;
    // pointer tilt
    pos.z += (uMouse.x * pos.x + uMouse.y * pos.y) * 0.06;
    // scroll recedes the plane slightly (parallax depth)
    pos.z -= uScroll * 0.35;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform sampler2D uTex;
  uniform vec2 uMouse;
  uniform float uTime;
  uniform float uScroll;
  varying vec2 vUv;
  void main() {
    vec2 uv = vUv;
    // pointer parallax on the image
    uv += uMouse * 0.014;
    // slow breathing zoom, tightening slightly as you scroll
    float zoom = 1.0 - 0.02 * sin(uTime * 0.15) + uScroll * 0.04;
    uv = (uv - 0.5) * zoom + 0.5;
    vec3 col = texture2D(uTex, uv).rgb;
    // warm grade
    col = mix(col, col * vec3(1.05, 0.99, 0.92), 0.6);
    // vignette
    float d = distance(vUv, vec2(0.5));
    col *= smoothstep(1.05, 0.28, d) * 0.35 + 0.72;
    // darken further with scroll so content reads over it
    col *= 1.0 - uScroll * 0.25;
    gl_FragColor = vec4(col, 1.0);
  }
`;

function DepthPlane({ scroll }: { scroll: React.MutableRefObject<number> }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const texture = useTexture(heroInterior);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uTex: { value: texture },
    }),
    [texture],
  );

  useFrame((state, delta) => {
    if (!mat.current) return;
    const u = mat.current.uniforms;
    u["uTime"]!.value += delta;
    const m = u["uMouse"]!.value as THREE.Vector2;
    m.x += (state.pointer.x - m.x) * 0.045;
    m.y += (state.pointer.y - m.y) * 0.045;
    // ease scroll uniform toward the live scroll progress
    u["uScroll"]!.value += (scroll.current - u["uScroll"]!.value) * 0.08;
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

/* ── Floating bronze dust motes ──────────────────────────────────────────
   A field of soft, additive points drifting slowly upward and swaying — the
   feeling of light catching dust in a quiet, sunlit interior. Pointer nudges
   the whole field for a touch of parallax. */

function DustField({ count = 90 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const { viewport } = useThree();

  const { positions, speeds, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4;
      positions[i * 3 + 2] = Math.random() * 0.6;
      speeds[i] = 0.02 + Math.random() * 0.05;
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions, speeds, phases };
  }, [count]);

  useFrame((state, delta) => {
    const pts = points.current;
    if (!pts) return;
    const arr = pts.geometry.attributes["position"] as THREE.BufferAttribute;
    const top = viewport.height / 2 + 0.5;
    for (let i = 0; i < count; i++) {
      let y = arr.getY(i) + speeds[i]! * delta * 6;
      if (y > top) y = -top; // recycle to the bottom
      const x = arr.getX(i) + Math.sin(state.clock.elapsedTime * 0.4 + phases[i]!) * delta * 0.15;
      arr.setY(i, y);
      arr.setX(i, x);
    }
    arr.needsUpdate = true;
    // gentle pointer parallax on the whole field
    pts.position.x += (state.pointer.x * 0.25 - pts.position.x) * 0.04;
    pts.position.y += (state.pointer.y * 0.15 - pts.position.y) * 0.04;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#c9a074"
        size={0.03}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HeroScene({ scroll }: { scroll: React.MutableRefObject<number> }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 2.4], fov: 45 }}
      gl={{ antialias: true, alpha: false }}
      className="h-full w-full"
    >
      <color attach="background" args={["#3d3229"]} />
      <DepthPlane scroll={scroll} />
      <DustField />
    </Canvas>
  );
}
