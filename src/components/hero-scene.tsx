"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls, Sparkles } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

type NodeData = { position: [number, number, number]; phase: number; scale: number; signal: boolean };

function NetworkField() {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const nodes = useMemo<NodeData[]>(() => Array.from({ length: 46 }, (_, i) => {
    const a = i * 2.399963;
    const y = 1 - (i / 45) * 2;
    const radius = Math.sqrt(1 - y * y);
    const r = 1.2 + (i % 5) * 0.17;
    return {
      position: [Math.cos(a) * radius * r, y * 1.65, Math.sin(a) * radius * r],
      phase: i * .31,
      scale: i % 7 === 0 ? .075 : .042,
      signal: i % 9 === 0
    };
  }), []);
  const links = useMemo(() => nodes.flatMap((node, i) => {
    const nearest = nodes.map((other, j) => ({ j, d: new THREE.Vector3(...node.position).distanceTo(new THREE.Vector3(...other.position)) }))
      .filter(({ j, d }) => j > i && d < 1.02).slice(0, 3);
    return nearest.map(({ j }) => [node.position, nodes[j].position] as [THREE.Vector3 | [number, number, number], THREE.Vector3 | [number, number, number]]);
  }), [nodes]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y = Math.sin(t * .12) * .12 + t * .035;
      group.current.rotation.x = Math.sin(t * .16) * .045;
    }
    if (core.current) {
      const pulse = 1 + Math.sin(t * 1.4) * .035;
      core.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={group}>
      <mesh ref={core}>
        <icosahedronGeometry args={[.48, 1]} />
        <meshStandardMaterial color="#e76543" roughness={.35} metalness={.28} wireframe />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[.66, 2]} />
        <meshBasicMaterial color="#a65d43" wireframe transparent opacity={.13} />
      </mesh>
      {nodes.map((node, i) => (
        <mesh key={i} position={node.position} scale={node.scale}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={node.signal ? "#e76543" : "#555a50"} emissive={node.signal ? "#6f2417" : "#171a16"} emissiveIntensity={node.signal ? 1.1 : .2} roughness={.42} />
        </mesh>
      ))}
      {links.map((points, i) => (
        <Line key={i} points={points} color="#85877f" transparent opacity={i % 5 === 0 ? .42 : .18} lineWidth={i % 5 === 0 ? 1 : .55} />
      ))}
      <mesh rotation={[Math.PI / 2.4, .2, 0]}>
        <torusGeometry args={[2.05, .003, 8, 160]} />
        <meshBasicMaterial color="#a65d43" transparent opacity={.55} />
      </mesh>
      <mesh rotation={[Math.PI / 2.1, -.35, .3]}>
        <torusGeometry args={[2.35, .002, 8, 160]} />
        <meshBasicMaterial color="#85877f" transparent opacity={.28} />
      </mesh>
      <Sparkles count={34} scale={5.5} size={1.1} speed={.12} color="#a65d43" opacity={.42} />
    </group>
  );
}

function SceneContents() {
  return (
    <>
      <ambientLight intensity={1.25} />
      <pointLight position={[3, 4, 4]} intensity={2.2} color="#f1c0a5" />
      <pointLight position={[-4, -2, -3]} intensity={1.1} color="#a65d43" />
      <NetworkField />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} rotateSpeed={.22} minPolarAngle={Math.PI * .34} maxPolarAngle={Math.PI * .66} />
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6.4], fov: 38 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <color attach="background" args={["#e9e5dc"]} />
      <Suspense fallback={null}><SceneContents /></Suspense>
    </Canvas>
  );
}
