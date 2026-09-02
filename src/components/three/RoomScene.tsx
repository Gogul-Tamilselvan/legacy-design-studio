import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows, RoundedBox } from "@react-three/drei";
import type { Group } from "three";

export type Finish = {
  id: string;
  label: string;
  swatch: string;
  wood: string;
  stone: string;
  upholstery: string;
  metal: string;
};

export const finishes: Finish[] = [
  { id: "oak", label: "Natural Oak", swatch: "#c39a6b", wood: "#c39a6b", stone: "#e8e2d7", upholstery: "#e6ded1", metal: "#8d7a5f" },
  { id: "walnut", label: "American Walnut", swatch: "#6b4630", wood: "#6b4630", stone: "#ddd6ca", upholstery: "#cfc4b2", metal: "#8a6b45" },
  { id: "travertine", label: "Roman Travertine", swatch: "#d8c7ad", wood: "#a98a63", stone: "#e5d8c0", upholstery: "#efe7da", metal: "#a08a63" },
  { id: "bronze", label: "Antique Bronze", swatch: "#8a6b45", wood: "#4d3626", stone: "#cfc7b8", upholstery: "#b9ab97", metal: "#8a6b45" },
];

function Room({ finish }: { finish: Finish }) {
  const group = useRef<Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    // gentle idle drift so the scene always feels alive
    group.current.rotation.y += (state.pointer.x * 0.12 - group.current.rotation.y) * 0.02;
  });

  return (
    <group ref={group} position={[0, -0.9, 0]}>
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[9, 9]} />
        <meshStandardMaterial color={finish.wood} roughness={0.72} metalness={0.02} />
      </mesh>

      {/* back wall */}
      <mesh position={[0, 1.85, -3]} receiveShadow>
        <planeGeometry args={[9, 3.7]} />
        <meshStandardMaterial color={finish.stone} roughness={0.95} />
      </mesh>
      {/* side wall */}
      <mesh position={[-4.5, 1.85, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[6, 3.7]} />
        <meshStandardMaterial color={finish.stone} roughness={0.95} />
      </mesh>

      {/* rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0.4]} receiveShadow>
        <planeGeometry args={[4.6, 3.2]} />
        <meshStandardMaterial color={finish.upholstery} roughness={1} />
      </mesh>

      {/* sofa */}
      <group position={[0, 0, -0.85]}>
        <RoundedBox args={[3.1, 0.42, 1.15]} radius={0.12} smoothness={4} position={[0, 0.34, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={finish.upholstery} roughness={0.95} />
        </RoundedBox>
        <RoundedBox args={[3.1, 0.62, 0.32]} radius={0.14} smoothness={4} position={[0, 0.7, -0.42]} castShadow>
          <meshStandardMaterial color={finish.upholstery} roughness={0.95} />
        </RoundedBox>
        <RoundedBox args={[0.3, 0.5, 1.15]} radius={0.12} smoothness={4} position={[-1.4, 0.55, 0]} castShadow>
          <meshStandardMaterial color={finish.upholstery} roughness={0.95} />
        </RoundedBox>
        <RoundedBox args={[0.3, 0.5, 1.15]} radius={0.12} smoothness={4} position={[1.4, 0.55, 0]} castShadow>
          <meshStandardMaterial color={finish.upholstery} roughness={0.95} />
        </RoundedBox>
      </group>

      {/* coffee table */}
      <group position={[0, 0, 0.85]}>
        <RoundedBox args={[1.7, 0.12, 0.9]} radius={0.03} smoothness={3} position={[0, 0.42, 0]} castShadow>
          <meshStandardMaterial color={finish.stone} roughness={0.42} />
        </RoundedBox>
        <mesh position={[0, 0.2, 0]} castShadow>
          <boxGeometry args={[0.7, 0.4, 0.5]} />
          <meshStandardMaterial color={finish.stone} roughness={0.5} />
        </mesh>
        <mesh position={[0.45, 0.56, 0]} castShadow>
          <cylinderGeometry args={[0.11, 0.14, 0.16, 24]} />
          <meshStandardMaterial color={finish.metal} roughness={0.28} metalness={0.85} />
        </mesh>
      </group>

      {/* armchair */}
      <group position={[2.4, 0, 0.9]} rotation={[0, -0.6, 0]}>
        <RoundedBox args={[0.95, 0.36, 0.9]} radius={0.1} smoothness={4} position={[0, 0.32, 0]} castShadow>
          <meshStandardMaterial color={finish.wood} roughness={0.6} />
        </RoundedBox>
        <RoundedBox args={[0.95, 0.6, 0.2]} radius={0.08} smoothness={4} position={[0, 0.66, -0.35]} castShadow>
          <meshStandardMaterial color={finish.wood} roughness={0.6} />
        </RoundedBox>
      </group>

      {/* floor lamp */}
      <group position={[-2.5, 0, -0.4]}>
        <mesh position={[0, 0.04, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.24, 0.08, 28]} />
          <meshStandardMaterial color={finish.metal} roughness={0.3} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0.9, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 1.7, 16]} />
          <meshStandardMaterial color={finish.metal} roughness={0.3} metalness={0.8} />
        </mesh>
        <mesh position={[0, 1.85, 0]}>
          <coneGeometry args={[0.34, 0.42, 28, 1, true]} />
          <meshStandardMaterial color="#f3ece0" roughness={0.9} side={2} emissive="#f0c98d" emissiveIntensity={0.35} />
        </mesh>
        <pointLight position={[0, 1.7, 0]} intensity={6} distance={6} color="#ffd9a8" />
      </group>

      {/* wall art */}
      <mesh position={[0, 2.1, -2.96]}>
        <planeGeometry args={[1.5, 1.05]} />
        <meshStandardMaterial color={finish.wood} roughness={0.8} />
      </mesh>

      {/* tall vase */}
      <mesh position={[3.3, 0.45, -1.6]} castShadow>
        <cylinderGeometry args={[0.16, 0.24, 0.9, 28]} />
        <meshStandardMaterial color={finish.metal} roughness={0.45} metalness={0.6} />
      </mesh>

      <ContactShadows position={[0, 0.02, 0]} opacity={0.35} scale={12} blur={2.6} far={4} />
    </group>
  );
}

export default function RoomScene({ finish }: { finish: Finish }) {
  return (
    <Canvas shadows dpr={[1, 1.6]} camera={{ position: [4.6, 2.4, 5.4], fov: 42 }} className="h-full w-full">
      <color attach="background" args={["#f4efe7"]} />
      <hemisphereLight args={["#fff6e8", "#c9bda9", 1.1]} />
      <directionalLight
        position={[5, 6, 4]}
        intensity={2.1}
        color="#ffe8c8"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-5, 3, -2]} intensity={0.5} color="#e8dcc8" />
      <Room finish={finish} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.15}
        autoRotate
        autoRotateSpeed={0.35}
        makeDefault
      />
    </Canvas>
  );
}
