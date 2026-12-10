"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type Point = [number, number, number];

function ProofStack() {
  const assembly = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const orbit = useRef<THREE.Group>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const update = () => setReducedMotion(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const agentNodes = useMemo<Point[]>(() => Array.from({ length: 20 }, (_, i) => {
    const angle = (i / 20) * Math.PI * 2;
    const radius = 2.05 + (i % 3) * .12;
    return [Math.cos(angle) * radius, Math.sin(i * .7) * .12, Math.sin(angle) * radius * .68];
  }), []);

  const layerPoints = useMemo(() => {
    const points: Point[][] = [];
    for (const y of [1.02, 0, -1.02]) {
      const layer: Point[] = [];
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 6; col++) {
          layer.push([-1.55 + col * .62, y, -.92 + row * .61]);
        }
      }
      points.push(layer);
    }
    return points;
  }, []);

  const crossLayerLinks = useMemo(() => {
    const links: [Point, Point][] = [];
    for (let i = 0; i < layerPoints[0].length; i++) {
      if (i % 2 === 0 || i % 5 === 0) {
        links.push([layerPoints[0][i], layerPoints[1][i]]);
        links.push([layerPoints[1][i], layerPoints[2][i]]);
      }
    }
    return links;
  }, [layerPoints]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!reducedMotion && assembly.current) {
      assembly.current.rotation.y = Math.sin(t * .12) * .08 + t * .018;
      assembly.current.rotation.x = Math.sin(t * .17) * .025;
    }
    if (!reducedMotion && orbit.current) orbit.current.rotation.y = -t * .012;
    if (core.current) {
      const pulse = reducedMotion ? 1 : 1 + Math.sin(t * 1.1) * .028;
      core.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={assembly}>
      <group>
        <mesh position={[0, 1.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.8, 2.55, 12, 8]} />
          <meshBasicMaterial color="#85877F" wireframe transparent opacity={.36} />
        </mesh>
        <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.8, 2.55, 12, 8]} />
          <meshBasicMaterial color="#777d72" wireframe transparent opacity={.3} />
        </mesh>
        <mesh position={[0, -1.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.8, 2.55, 12, 8]} />
          <meshBasicMaterial color="#777d72" wireframe transparent opacity={.22} />
        </mesh>
      </group>

      {layerPoints.map((layer, layerIndex) => layer.map((point, i) => (
        <mesh key={`layer-${layerIndex}-${i}`} position={point} scale={i % 7 === 0 ? .055 : .027}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color={layerIndex === 0 ? "#85877F" : "#666d62"} />
        </mesh>
      )))}

      {crossLayerLinks.map(([start, end], i) => (
        <Line key={`proof-link-${i}`} points={[start, end]} color={i % 3 === 0 ? "#e76543" : "#85877f"} transparent opacity={i % 3 === 0 ? .52 : .24} lineWidth={i % 3 === 0 ? 1.15 : .7} />
      ))}

      <group ref={orbit}>
        {agentNodes.map((point, i) => (
          <group key={i} position={point}>
            <mesh scale={i % 4 === 0 ? .075 : .045}>
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial color={i % 4 === 0 ? "#e76543" : "#555b51"} emissive={i % 4 === 0 ? "#6b2418" : "#11140f"} emissiveIntensity={i % 4 === 0 ? .8 : .15} />
            </mesh>
            <mesh scale={i % 4 === 0 ? .13 : .085}>
              <sphereGeometry args={[1, 8, 8]} />
              <meshBasicMaterial color={i % 4 === 0 ? "#e76543" : "#85877f"} transparent opacity={.07} />
            </mesh>
          </group>
        ))}
      </group>

      {agentNodes.filter((_, i) => i % 2 === 0).map((point, i) => (
        <Line key={`identity-link-${i}`} points={[point, layerPoints[0][(i * 3) % layerPoints[0].length]]} color="#85877f" transparent opacity={.17} lineWidth={.65} />
      ))}

      <mesh ref={core} position={[0, 0, 0]}>
        <octahedronGeometry args={[.42, 1]} />
        <meshStandardMaterial color="#e76543" roughness={.34} metalness={.22} wireframe />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <icosahedronGeometry args={[.64, 1]} />
        <meshBasicMaterial color="#85877F" wireframe transparent opacity={.13} />
      </mesh>
      <mesh rotation={[Math.PI / 2.3, .2, .15]}>
        <torusGeometry args={[2.5, .003, 8, 160]} />
        <meshBasicMaterial color="#85877F" transparent opacity={.4} />
      </mesh>
      <mesh rotation={[Math.PI / 2.1, -.3, .2]}>
        <torusGeometry args={[2.72, .002, 8, 160]} />
        <meshBasicMaterial color="#85877f" transparent opacity={.2} />
      </mesh>
    </group>
  );
}

function SceneContents() {
  return (
    <>
      <ambientLight intensity={1.15} />
      <pointLight position={[3, 4, 4]} intensity={1.8} color="#f1c0a5" />
      <pointLight position={[-4, -2, -3]} intensity={.8} color="#85877F" />
      <ProofStack />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} rotateSpeed={.16} minPolarAngle={Math.PI * .34} maxPolarAngle={Math.PI * .66} />
    </>
  );
}

export default function HeroScene() {
  const mobile = typeof window !== "undefined" && window.matchMedia("(max-width: 720px)").matches;
  return (
    <Canvas camera={{ position: [0, 0, 6.8], fov: 38 }} dpr={mobile ? [1, 1.1] : [1, 1.35]} gl={{ antialias: !mobile, alpha: true, powerPreference: "low-power" }} fallback={<div className="scene-fallback">EXECUTION → COMMITMENT → VERIFICATION</div>}>
      <color attach="background" args={["#F1EFE7"]} />
      <Suspense fallback={null}><SceneContents /></Suspense>
    </Canvas>
  );
}
