"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const TOKEN_COLORS = ["#0c5c56", "#b8612d", "#1a2421", "#7ea9a2"] as const;

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function Token({
  curve,
  offset,
  speed,
  color,
  reduced,
}: {
  curve: THREE.CatmullRomCurve3;
  offset: number;
  speed: number;
  color: string;
  reduced: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const progress = reduced ? offset : (offset + clock.elapsedTime * speed) % 1;
    mesh.position.copy(curve.getPointAt(progress));
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.16, 24, 24]} />
      <meshStandardMaterial color={color} roughness={0.4} metalness={0.04} />
    </mesh>
  );
}

function FloorScene({ reduced }: { reduced: boolean }) {
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-3.1, 0.38, 0.85),
        new THREE.Vector3(-1.35, 0.38, 0.1),
        new THREE.Vector3(0.55, 0.38, -0.2),
        new THREE.Vector3(2.55, 0.38, 0.65),
      ]),
    [],
  );

  const rooms: { position: [number, number, number]; color: string }[] = [
    { position: [-2.3, 0.2, 0], color: "#9fd0c8" },
    { position: [0, 0.2, 0], color: "#e7c4a8" },
    { position: [2.3, 0.2, 0], color: "#d5e4e0" },
  ];

  return (
    <>
      <color attach="background" args={["#e7f0ee"]} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 7, 3]} intensity={1.2} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[5.5, 56]} />
        <meshStandardMaterial color="#f6f3ec" />
      </mesh>
      {rooms.map((room) => (
        <mesh key={room.color} position={room.position}>
          <boxGeometry args={[1.85, 0.4, 1.4]} />
          <meshStandardMaterial color={room.color} />
        </mesh>
      ))}
      <mesh>
        <tubeGeometry args={[curve, 64, 0.03, 8, false]} />
        <meshStandardMaterial color="#8c4e28" />
      </mesh>
      {TOKEN_COLORS.map((color, index) => (
        <Token
          key={color}
          curve={curve}
          color={color}
          offset={index / TOKEN_COLORS.length}
          speed={0.07 + index * 0.012}
          reduced={reduced}
        />
      ))}
    </>
  );
}

export default function FlowScene() {
  const reduced = usePrefersReducedMotion();
  return (
    <Canvas camera={{ position: [0.1, 4.2, 6.8], fov: 40 }} dpr={[1, 1.5]}>
      <FloorScene reduced={reduced} />
      <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2.12} minDistance={4.2} maxDistance={11} />
    </Canvas>
  );
}
