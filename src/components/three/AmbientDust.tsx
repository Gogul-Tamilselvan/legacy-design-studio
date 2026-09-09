"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* Slow, low-opacity field of bronze motes drifting through a dark panel —
   the feeling of light catching dust in a still, quiet interior. Pointer
   nudges the field for a whisper of parallax. Purely atmospheric. */

function Motes({ count = 70 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const { viewport } = useThree();

  const { positions, speeds, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
      speeds[i] = 0.015 + Math.random() * 0.04;
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions, speeds, phases };
  }, [count]);

  useFrame((state, delta) => {
    const pts = points.current;
    if (!pts) return;
    const arr = pts.geometry.attributes["position"] as THREE.BufferAttribute;
    const top = viewport.height / 2 + 0.6;
    for (let i = 0; i < count; i++) {
      let y = arr.getY(i) + speeds[i]! * delta * 6;
      if (y > top) y = -top;
      const x = arr.getX(i) + Math.sin(state.clock.elapsedTime * 0.35 + phases[i]!) * delta * 0.12;
      arr.setY(i, y);
      arr.setX(i, x);
    }
    arr.needsUpdate = true;
    pts.position.x += (state.pointer.x * 0.3 - pts.position.x) * 0.03;
    pts.position.y += (state.pointer.y * 0.2 - pts.position.y) * 0.03;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#c9a074"
        size={0.028}
        sizeAttenuation
        transparent
        opacity={0.45}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function AmbientDust() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <Motes />
    </Canvas>
  );
}
